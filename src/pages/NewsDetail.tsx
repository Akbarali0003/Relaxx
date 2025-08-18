import { useParams, Link } from "react-router-dom";
import { useNotification } from "@/pages/NotificationProvider";

const newsData = [
  {
    id: 1,
    title: "Yangi filial ochildi! 🎉",
    description:
      "Relax Cafe endi Kitob tumanida ham o‘z eshiklarini ochdi. Yangi filialimiz zamonaviy dizayn, qulay o‘rindiqlar va keng menyu bilan sizni kutmoqda. Siz bu yerda nafaqat mazali taomlardan, balki iliq muhit va do‘stona xizmatdan ham bahramand bo‘lasiz. Yangi joyimizda issiq ichimliklaringizni sipqorib, yaqinlaringiz bilan vaqt o‘tkazing.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Kuzgi menyu taqdimoti 🍂",
    description:
      "Kuz fasli uchun maxsus menyu tayyorladik. Bu menyuda siz yangi ta’mlar, issiq ichimliklar va shirinliklarni topasiz. Har bir taomimiz sevgi va e’tibor bilan tayyorlangan bo‘lib, sovuq kuz kunlaringizni yanada yoqimli qiladi. Oila va do‘stlar bilan birga kelib, kuzgi lazzatlardan bahramand bo‘ling.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Jonli musiqa kechalari 🎶",
    description:
      "Relax Cafe sahnasida har juma va shanba kunlari jonli musiqa kechalari o‘tkaziladi. Mahalliy va taniqli ijrochilar siz uchun eng yaxshi qo‘shiqlarni ijro etishadi. Bu sizga iliq muhitda dam olish va sifatli musiqadan bahramand bo‘lish imkonini beradi.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwRhDSqv96Q7kz7aNVFM8eP7fHu53QaFOqqg&s",
  },
];

export default function NewsDetail() {
  const { id } = useParams();
  const news = newsData.find((n) => n.id === Number(id));

  if (!news) {
    return (
      <div className="container mx-auto py-16 text-center">
        <h2 className="text-3xl font-bold text-red-500">Yangilik topilmadi</h2>
        <Link
          to="/news"
          className="mt-5 inline-block bg-cafe-orange dark:bg-cafe-gold text-white dark:text-gray-900 px-4 py-2 rounded-lg"
        >
          ← Orqaga qaytish
        </Link>
      </div>
    );
  }
  const { showNotification } = useNotification();

  return (
    <div className="container mx-auto  py-20 px-6 pt-12 pb-0">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Rasm */}
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Matn */}
        <div>
          <h1 className="text-4xl font-extrabold mb-6 text-cafe-orange dark:text-cafe-gold">
            {news.title}
          </h1>
          <p className="text-lg leading-relaxed text-white dark:text-gray-300 mb-8">
            {news.description}
          </p>
          <Link
            to="/news"
            className="inline-block bg-cafe-orange dark:bg-cafe-gold text-white-800 dark:text-gray-900 px-6 py-3 rounded-lg shadow hover:opacity-90 transition"
          >
            ← Yangiliklarga qaytish
          </Link>
        </div>
      </div>
    </div>
  );
}
