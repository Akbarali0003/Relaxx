import { Coffee, Cake, Wifi, Music, Calendar, Users } from "lucide-react";

const services = [
  {
    icon: <Coffee className="w-10 h-10 text-yellow-400" />,
    title: "Issiq va Sovuq Ichimliklar",
    description: "Eng mazali kofe, choy va sovuq ichimliklarimiz bilan zavqlaning."
  },
  {
    icon: <Cake className="w-10 h-10 text-pink-400" />,
    title: "Shirinliklar",
    description: "Tortlar, piroglar va yangi pishirilgan desertlar."
  },
  {
    icon: <Users className="w-10 h-10 text-blue-400" />,
    title: "Joy Band Qilish",
    description: "Tadbirlar yoki uchrashuvlar uchun joy ajratib beramiz."
  },
  {
    icon: <Wifi className="w-10 h-10 text-green-400" />,
    title: "Bepul Wi-Fi",
    description: "Mijozlarimiz uchun tezkor va bepul internet."
  },
  {
    icon: <Music className="w-10 h-10 text-purple-400" />,
    title: "Jonli Musiqa",
    description: "Har hafta jonli musiqa va akustik kechalar."
  },
  {
    icon: <Calendar className="w-10 h-10 text-red-400" />,
    title: "Maxsus Tadbirlar",
    description: "Tug‘ilgan kun, uchrashuv yoki seminarlar uchun xizmat."
  },
];

export default function Xizmatlar() {
  return (
    <section className="py-16  text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-orange-500 text-center mb-12">Bizning Xizmatlar</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-gray-900 rounded-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform shadow-lg"
            >
              {service.icon}
              <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-gray-300">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
