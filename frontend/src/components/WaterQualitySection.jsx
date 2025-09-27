import React from 'react';
import { useTranslation } from 'react-i18next';

const WaterQualitySection = () => {
  const { t } = useTranslation();

  return (
    // Фон секции изменен на белый
    <section className="py-20 px-4 relative overflow-hidden bg-white">
      {/* Декоративные круги осветлены и сделаны статичными */}
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-20 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-20 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>

      {/* Контейнер сделан светло-серым, с рамкой и стандартной тенью */}
      <div className="relative container mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-10 sm:p-14 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          <div className="lg:col-span-1">
            {/* Заголовок перекрашен в темный цвет */}
            <h3 className="text-5xl md:text-6xl font-extrabold text-slate-800">
              {t('waterQuality.title1')} <br /> {t('waterQuality.title2')}
            </h3>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {/* Текст параграфов и акценты перекрашены */}
            <p className="text-2xl md:text-3xl font-semibold text-slate-700 leading-snug">
              {t('waterQuality.text1')}{" "}
              <span className="text-blue-500">
                {t('waterQuality.highlight1')}
              </span>{" "}
              {t('waterQuality.text1_cont')}
            </p>
            <p className="text-2xl md:text-3xl font-semibold text-slate-700 leading-snug">
              {t('waterQuality.text2')}{" "}
              <span className="text-blue-500">
                {t('waterQuality.highlight2')}
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaterQualitySection;