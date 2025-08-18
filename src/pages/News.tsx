import { Link } from "react-router-dom";

const newsData = [
  {
    id: 1,
    title: "Yangi filial ochildi! 🎉",
    description:
      "Relax Cafe endi Kitob tumanida ham o‘z eshiklarini ochdi. Sizni yangi va zamonaviy muhitda kutib qolamiz.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Kuzgi menyu taqdimoti 🍂",
    description:
      "Kuz fasli uchun maxsus ichimliklar va shirinliklar taqdim etildi. Issiq ichimlik bilan salqin kunlardan zavqlaning.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Jonli musiqa kechalari 🎶",
    description:
      "Har juma va shanba kunlari Relax Cafe sahnasida jonli musiqa kechalari bo‘lib o‘tadi.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwRhDSqv96Q7kz7aNVFM8eP7fHu53QaFOqqg&s",
  },
];

export default function News() {
  return (
    <div className="container mx-auto  py-20 px-6 pt-12 pb-0">
      <h1 className="text-4xl text-black-800 font-extrabold text-center mb-10 text-cafe-orange dark:text-cafe-gold">
        📰 Yangiliklar
      </h1>

      <div className="grid gap-8 md:grid-cols-3">
        {newsData.map((news) => (
          <div
            key={news.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105"
          >
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">
                {news.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-5">
                {news.description}
              </p>
              <Link
                to={`/news/${news.id}`}
                className="inline-block bg-cafe-orange dark:bg-cafe-gold text-white dark:text-gray-900 px-4 py-2 rounded-lg shadow hover:opacity-90 transition"
              >
                Batafsil o‘qish →
              </Link>
            </div>
          </div>
        ))}
      </div>
      
    </div>
    
  );
  
}
