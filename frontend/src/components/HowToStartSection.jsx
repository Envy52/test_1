import React from "react"; 
import { Phone, FileText, ShoppingCart, Wrench, DollarSign } from "lucide-react";
import { useTranslation } from "react-i18next";

const HowToStartSection = () => {
  const { t } = useTranslation();

  const steps = [
    { icon: <Phone size={24} />, text: t("howToStart.step1") },
    { icon: <FileText size={24} />, text: t("howToStart.step2") },
    { icon: <ShoppingCart size={24} />, text: t("howToStart.step3") },
    { icon: <Wrench size={24} />, text: t("howToStart.step4") },
    { icon: <DollarSign size={24} />, text: t("howToStart.step5") },
  ];

  return (
    // Фон секции изменен на светлый
    <section className="py-20 px-4 relative overflow-hidden bg-slate-50">
      {/* Декоративные круги осветлены */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>

      {/* Контейнер сделан белым со стандартной тенью и рамкой */}
      <div className="relative container mx-auto bg-white border border-slate-200 rounded-3xl p-10 sm:p-14 shadow-xl">
        {/* Заголовок сделан темным */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-12 text-center lg:text-left">
          {t("howToStart.title")}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex items-center space-x-5 group hover:translate-x-2 transition-transform"
              >
                {/* Градиент для цифр обновлен */}
                <span className="text-3xl font-extrabold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  {index + 1}
                </span>
                {/* Фон иконок приведен к единому светло-синему стилю */}
                <div className="bg-blue-100 text-blue-500 rounded-full p-3 flex-shrink-0 shadow-md">
                  {step.icon}
                </div>
                {/* Текст шага стал темным */}
                <span className="text-xl font-semibold text-slate-700">
                  {step.text}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-center lg:justify-end">
            {/* Тень от изображения заменена на стандартную */}
            <img
              src="/images/hero.jpg" 
              alt={t("howToStart.imageAlt")}
              className="rounded-2xl w-full max-w-md shadow-xl hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToStartSection;