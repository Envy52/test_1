import React from "react";
import { useTranslation } from "react-i18next";

// Логотип адаптирован под светлый стиль
const LogoIcon = () => (
  <div className="bg-white border-4 border-blue-400 rounded-2xl p-4 mb-6">
    <svg
      width="96"
      height="96"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-blue-500" // Цвет иконки стал светлее
    >
      <path
        d="M3 8 C3 8 5 6 8 6 C11 6 13 10 16 10 C19 10 21 8 21 8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 16 C3 16 5 14 8 14 C11 14 13 18 16 18 C19 18 21 16 21 16"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const InfoSection = () => {
  const { t } = useTranslation();

  return (
    // Фон секции изменен на белый
    <section className="relative pt-12 pb-20 px-4 bg-white overflow-hidden">
      {/* Декоративные круги сделаны очень светлыми */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Левый блок: светлый фон, стандартная тень и новый эффект при наведении */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-12 shadow-lg flex flex-col justify-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            {/* Текст стал темным, тени убраны */}
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-800 leading-tight">
              {t("info.title")}
            </h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              {t("info.description")}
            </p>
          </div>

          {/* Правый блок: акцентный светло-синий фон */}
          <div className="relative rounded-3xl p-12 bg-blue-50 border border-blue-200 shadow-lg flex flex-col justify-center items-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            {/* Внутренние декоративные круги также осветлены */}
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-blue-200/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-sky-200/20 rounded-full blur-3xl"></div>
            
            <LogoIcon />

            {/* Название компании выделено градиентом */}
            <span className="text-5xl sm:text-6xl font-extrabold mt-4 tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              AQUABOX
            </span>

            {/* Подзаголовок стал светло-серым */}
            <span className="text-xl sm:text-2xl font-medium text-slate-500 tracking-[0.25em] mt-4">
              CLEAR WATER
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;