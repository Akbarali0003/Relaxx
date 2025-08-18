import { HelpCircle, ShieldCheck, Clock, Users } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      icon: <HelpCircle className="w-8 h-8 text-orange-500" />,
      question: "Xizmatlaringiz qanday ishlaydi?",
      answer:
        "Biz mijozlarga qulay va tezkor xizmat ko‘rsatish uchun zamonaviy texnologiyalarni qo‘llaymiz.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
      question: "Ma’lumotlarim xavfsizmi?",
      answer:
        "Ha, barcha ma’lumotlaringiz shifrlangan va faqat siz uchun mavjud bo‘ladi.",
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-500" />,
      question: "Xizmatdan qachon foydalanish mumkin?",
      answer:
        "Xizmatimiz 24/7 ishlaydi, istalgan vaqtda murojaat qilishingiz mumkin.",
    },
    {
      icon: <Users className="w-8 h-8 text-purple-500" />,
      question: "Jamoangiz tajribali emasmi?",
      answer:
        "Jamoamizda o‘z sohasida 5+ yillik tajribaga ega mutaxassislar ishlaydi.",
    },
  ];

  return (
    <div className=" py-20 px-6 pt-12 pb-0">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-orange-500">Ko‘p so‘raladigan savollar</h2>
        <p className="text-white-600 mt-3">
          Quyida eng ko‘p beriladigan savollarga javoblarni topishingiz mumkin.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200"
          >
            <div className="flex items-center gap-4 mb-3">
              {faq.icon}
              <h3 className="text-lg font-semibold text-orange-500">{faq.question}</h3>
            </div>
            <p className="text-white-600">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
