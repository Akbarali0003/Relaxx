import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        successMessage: "Action completed successfully!",
        errorMessage: "Something went wrong!"
      }
    },
    uz: {
      translation: {
        successMessage: "Amal muvaffaqiyatli bajarildi!",
        errorMessage: "Xatolik yuz berdi!"
      }
    },
    ru: {
      translation: {
        successMessage: "Действие выполнено успешно!",
        errorMessage: "Произошла ошибка!"
      }
    }
  },
  lng: "uz", 
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
