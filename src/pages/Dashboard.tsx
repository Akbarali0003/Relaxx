import React, { useState, useEffect } from "react";
import { ShoppingCart, Coffee, Users, PieChart, Home } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { icon: <ShoppingCart size={32} />, label: "Buyurtmalar", value: "128", color: "bg-white" ,  height: "h-[150px]", width: "w-[200px]"},
    { icon: <Coffee size={32} />, label: "Mahsulotlar", value: "45", color: "bg-green-100" },
    { icon: <Users size={32} />, label: "Mijozlar", value: "342", color: "bg-blue-100" },
    { icon: <PieChart size={32} />, label: "Savdo Analytics", value: "$12.4k", color: "bg-purple-100" },
    { icon: <Home size={32} />, label: "Kafe Xodimlari", value: "12", color: "bg-yellow-100" },
    { icon: <Coffee size={32} />, label: "Yangi Menu", value: "8", color: "bg-pink-100" },
    { icon: <ShoppingCart size={32} />, label: "Bugungi Buyurtmalar", value: "25", color: "bg-orange-100" },
    
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % stats.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen text-gray-800 p-5">
      
      <aside className="w-50 p-6 rounded-r-lg shadow flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-orange-500 mb-4 text-indigo-600">Cafe Admin</h2>
        <nav className="flex flex-col gap-3">
          {["Dashboard", "Buyurtmalar", "Mahsulotlar", "Mijozlar"].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 p-2 text-white rounded hover:bg-orange-500 cursor-default transition">
              {idx === 0 && <Home size={20} />}
              {idx === 1 && <ShoppingCart size={20} />}
              {idx === 2 && <Coffee size={20} />}
              {idx === 3 && <Users size={20} />}
              {item}
            </div>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <h1 className="text-3xl text-orange-500 font-bold mb-6">Dashboard</h1>

     <div className="w-full mb-8 relative overflow-hidden">
          <div className="flex transition-transform gap-6 duration-500 w-[450px]" style={{ transform: `translateX(-${currentIndex * 80}%)` }}>
            {stats.map((card, idx) => (
              <div key={idx} className={`min-w-full flex flex-col items-center p-6 rounded-lg ${card.width} ${card.color} shadow`}>
                {card.icon}
                <p className="text-gray-700  text-sm mt-2">{card.label}</p>
                <p className="text-lg font-bold mt-1">{card.value}</p>
              </div>
            ))}
          </div>
        </div>

<h2 className="text-2xl text-orange-500 font-semibold mb-4">Tezkor Ko‘rinish</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Buyurtmalar", "Mahsulotlar", "Mijozlar"].map((btn, idx) => (
            <div key={idx} className="p-6 bg-white hover:bg-orange-500 rounded-lg shadow text-center cursor-pointer hover:shadow-md transition-3s">
              {btn}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
