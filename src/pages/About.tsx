import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function About() {
  return (
    <div className="container mx-auto  py-12 px-6 pt-12 pb-0">
      <h1 className="text-4xl font-playfair font-bold mb-6 text-cafe-orange dark:text-cafe-gold animate-fade-in">
        ☕ Biz haqimizda
      </h1>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Matn qismi */}
        <div className="font-poppins">
          <p className="text-lg text-white-700 dark:text-gray-300 mb-4 leading-relaxed">
            Relax Cafe — bu nafaqat mazali taomlar va sifatli ichimliklar,
            balki qalbingizga iliqlik bag‘ishlaydigan maskan. Biz 
            mijozlarimiz uchun unutilmas dam olish va iliq muhit yaratib
            kelmoqdamiz. Har bir tashrif buyurganingizda sizni yangi ta’mlar,
            yangi tajribalar va do‘stona muhit kutadi.
          </p>
          <p className="text-lg text-white-700 dark:text-gray-300 mb-4 leading-relaxed">
            Menyumizda turli xil milliy va xorijiy taomlar, o‘ziga xos desertlar
            va eng muhimi, sevgi va e’tibor bilan tayyorlangan qahvalar mavjud.
            Bizning baristalarimiz eng sifatli donlardan foydalangan holda
            sizga energiya va kayfiyat ulashadigan ichimliklar tayyorlashadi.
          </p>
        
          <p className="text-lg text-white-700 dark:text-gray-300 leading-relaxed">
            Biz uchun eng katta yutuq — bu mijozlarimizning mamnuniyati. Sizni
            Relax Cafe’da kutib qolamiz, chunki bu yerda siz nafaqat taom
            tanlaysiz, balki xotiralar to‘playsiz. 🌿
          </p>
        </div>

        {/* Slider qismi */}
        <div className="rounded-lg overflow-hidden shadow-lg border border-gray-300 dark:border-gray-700">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 2000 }}
            loop={true}
            className="w-full h-full"
          >
            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
                alt="Relax Cafe ichki ko‘rinishi"
                className="w-full h-96 object-cover"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
                alt="Kofe tayyorlash jarayoni"
                className="w-full h-96 object-cover"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
                alt="Kafe ichidagi mijozlar"
                className="w-full h-96 object-cover"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
