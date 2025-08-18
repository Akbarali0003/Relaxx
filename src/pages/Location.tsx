export default function Location() {
  return (
    <div className="container mx-auto px-4 py-10 min-h-[70vh]">
      <h1 className="text-4xl font-bold mb-6 text-cafe-orange dark:text-cafe-gold animate-fade-in">
        📍 Lokatsiya
      </h1>
      <p className="text-lg text-white-700 dark:text-gray-300 mb-6 text-start">
        Kitob tumani
      </p>

      {/* Google Map Embed */}
      <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg border border-gray-300 dark:border-gray-700">
        <iframe
          title="Kitob Tumani Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22437.453691740162!2d66.8542417!3d39.1437408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f4cb937948d740d%3A0x627be1c4fe224240!2sKitob%20tumani%2C%20Qashqadaryo%20Viloyati%2C%20O%CA%BBzbekiston!5e0!3m2!1suz!2s!4v1691830411783!5m2!1suz!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
