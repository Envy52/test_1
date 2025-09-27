import React from 'react';
import { useTranslation } from 'react-i18next';

const SupportSection = () => {
  const { t } = useTranslation();

  return (
    // Фон секции изменен на белый
    <section className="py-20 px-4 relative overflow-hidden bg-white">
      {/* Декоративные круги заменены на несколько статичных и очень светлых */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>

      {/* Контейнер сделан светло-серым с рамкой и стандартной тенью */}
      <div className="relative container mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-10 sm:p-14 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Текст заголовка стал темным, а акцент - синим */}
          <h2 className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight hover:translate-x-1 transition-transform duration-300">
            {t('support.title1')} <span className="text-blue-500">{t('support.title2')}</span>
          </h2>

          <div className="space-y-6">
            {/* Текст параграфов стал темным, тени убраны */}
            <p className="text-2xl md:text-3xl font-semibold text-slate-700 leading-snug hover:translate-x-1 transition-transform duration-300">
              {t('support.text1')} <span className="text-blue-500">{t('support.highlight1')}</span> {t('support.text1_cont')}
            </p>
            <p className="text-2xl md:text-3xl font-semibold text-slate-700 leading-snug hover:translate-x-1 transition-transform duration-300">
              {t('support.text2')} <span className="text-blue-500">{t('support.highlight2')}</span> {t('support.text2_cont')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;