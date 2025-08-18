import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "@/components/ui/sonner";

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 5;
const ATTEMPT_KEY = "signin_attempts";

const schema = z.object({
  email: z.string().email("Email noto‘g‘ri").max(100, "Juda uzun email"),
  password: z.string()
    .min(8, "Kamida 8 ta belgidan iborat bo‘lsin")
    .regex(/[A-Za-z]/, "Hech bo‘lmaganda 1 ta harf bo‘lsin")
    .regex(/\d/, "Hech bo‘lmaganda 1 ta raqam bo‘lsin"),
  remember: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

function getAttempts() {
  const raw = localStorage.getItem(ATTEMPT_KEY);
  if (!raw) return { count: 0, lockedUntil: 0 };
  try { return JSON.parse(raw) as { count: number; lockedUntil: number }; }
  catch { return { count: 0, lockedUntil: 0 }; }
}
function setAttempts(data: { count: number; lockedUntil: number }) {
  localStorage.setItem(ATTEMPT_KEY, JSON.stringify(data));
}
function resetAttempts() {
  setAttempts({ count: 0, lockedUntil: 0 });
}

export default function SignIn() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lockRemaining, setLockRemaining] = useState<number>(0);

  const { register, handleSubmit, formState: { errors }, setError } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    const t = setInterval(() => {
      const now = Date.now();
      const { lockedUntil } = getAttempts();
      const diff = Math.max(0, lockedUntil - now);
      setLockRemaining(diff);
      if (diff === 0 && lockedUntil > 0) resetAttempts();
    }, 500);
    return () => clearInterval(t);
  }, []);

  const onSubmit = async (values: FormValues) => {
    const { count, lockedUntil } = getAttempts();
    if (lockedUntil && Date.now() < lockedUntil) {
      toast("Kirish vaqtincha bloklangan", {
        description: `Iltimos ${Math.ceil(lockRemaining / 1000)} soniya kuting.`,
      });
      return;
    }

    try {
      setLoading(true);
      await new Promise(r => setTimeout(r, 900));
      const ok = values.email === "test@demo.com" && values.password === "Demo1234";

      if (!ok) {
        const next = count + 1;
        if (next >= MAX_ATTEMPTS) {
          const until = Date.now() + LOCK_MINUTES * 60 * 1000;
          setAttempts({ count: next, lockedUntil: until });
          toast("Kirish bloklandi", {
            description: `${LOCK_MINUTES} daqiqadan keyin urinib ko‘ring.`,
          });
        } else {
          setAttempts({ count: next, lockedUntil: 0 });
          const left = MAX_ATTEMPTS - next;
          setError("password", { message: `Email yoki parol noto‘g‘ri. Qolgan urinish: ${left}` });
        }
        return;
      }

      resetAttempts();
      if (values.remember) {
        localStorage.setItem("auth_email", values.email);
      } else {
        localStorage.removeItem("auth_email");
      }
      toast("Muvaffaqiyatli!", { description: "Kirish amalga oshirildi." });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-[600px] py-20 px-6 pt-12 pb-0">
      <div className="w-full max-w-md rounded-xl h-[450px] shadow-lg p-6 bg-white">
        <h1 className="text-2xl font-bold mb-1 text-gray-900">Sign In</h1>
        <p className="text-sm mb-6 text-gray-600">Hisobingizga kiring</p>

        {lockRemaining > 0 && (
          <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            Juda ko‘p xato urinish. {Math.ceil(lockRemaining / 1000)} soniya kuting.
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-800">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400 text-black"
              placeholder="you@example.com"
              {...register("email")}
              defaultValue={typeof window !== "undefined" ? localStorage.getItem("auth_email") || "" : ""}
            />
            {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-800">Parol</label>
            <div className="relative">
              <input
                id="password"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                className="w-full rounded-lg border px-3 py-2 pr-10 outline-none focus:ring-2 focus:ring-orange-400 text-black"
                placeholder="Kamida 8 belgi, harf va raqam"
                {...register("password")}
              />
              <button
                type="button"
                aria-label={showPass ? "Parolni yashirish" : "Parolni ko‘rsatish"}
                onClick={() => setShowPass(v => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-gray-100"
              >
                {showPass ? <EyeOff size={18} className="text-gray-700" /> : <Eye size={18} className="text-gray-700" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
          </div>

          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-gray-800">
              <input type="checkbox" className="accent-orange-500" {...register("remember")} />
              Meni eslab qol
            </label>
            
          </div>

          <button
            type="submit"
            disabled={loading || lockRemaining > 0}
            className="w-full rounded-lg bg-orange-500 text-white font-semibold py-2.5 hover:bg-orange-600 disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="animate-spin" size={18} />}
            Kirish
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-800">
          Hisob yo‘qmi?{" "}
          
        </p>
      </div>
    </div>
  );
}
