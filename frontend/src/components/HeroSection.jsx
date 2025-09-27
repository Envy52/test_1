import React from "react";
import { Mountain } from "lucide-react";
import { useTranslation } from "react-i18next";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative pt-8 px-4">
      <div className="container mx-auto mb-10 md:mb-20">
        {/* Основной блок: фон изменен на светлый, тень стала мягче */}
        <div className="relative w-full h-auto md:h-[600px] rounded-3xl overflow-hidden shadow-xl bg-slate-50">
          
          {/* Декоративные элементы: заменены на очень светлые и размытые круги */}
          <div className="absolute inset-0">
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-100/50 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-20 -right-10 w-96 h-96 bg-blue-50/50 blur-3xl rounded-full"></div>
          </div>

          {/* Контентный блок: текст сделан темным */}
          <div className="relative z-10 h-full flex flex-col justify-between p-8 sm:p-12 md:p-20 text-slate-800">
            <div>
              {/* Бейдж: переделан в светло-синем стиле */}
              <div className="inline-flex items-center space-x-3 bg-blue-100 px-4 py-2 rounded-full border border-blue-200">
                <Mountain size={20} className="text-blue-500" />
                <span className="font-semibold text-sm text-blue-700">
                  {t("hero.badge")}
                </span>
              </div>
            </div>

            <div className="mt-10 md:mt-0">
              {/* Заголовок: убраны тени, градиент адаптирован под светлый фон */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                {t("hero.title.line1")}
                <br />
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  {t("hero.title.line2")}
                </span>
                <br />
                {t("hero.title.line3")}
              </h1>
              {/* Подзаголовок: текст сделан светло-серым, тени убраны */}
              <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl">
                {t("hero.subtitle")}
              </p>

              <div className="mt-8">
                {/* Кнопка: полностью переделана под новый стиль */}
                <a
                  href="#"
                  className="inline-block px-8 py-3 rounded-full font-semibold text-lg text-white bg-blue-500 shadow-lg hover:bg-blue-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {t("hero.button")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;