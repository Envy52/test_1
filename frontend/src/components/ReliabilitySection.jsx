import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Cog, Award } from 'lucide-react';

const ReliabilitySection = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <ShieldCheck size={28} />,
      text: t('reliability.feature1'),
    },
    {
      icon: <Cog size={28} />,
      text: t('reliability.feature2'),
    },
    {
      icon: <Award size={28} />,
      text: t('reliability.feature3'),
    },
  ];

  return (
    // Фон секции изменен на белый
    <section className="bg-white py-20 px-4 relative overflow-hidden">
      {/* Декоративные круги осветлены */}
      <div className="absolute inset-0">
        <div className="absolute -top-20 left-1/4 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>

      {/* Контейнер сделан светло-серым с обычной тенью и рамкой */}
      <div className="relative container mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-10 sm:p-14 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            {/* Текст заголовка перекрашен в темный, акцент - в синий */}
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-10">
              {t('reliability.title')} <span className="text-blue-500">{t('reliability.highlight')}</span>
            </h2>
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-4 group hover:translate-x-2 transition-transform duration-300"
                >
                  {/* Иконки: фон светло-синий, цвет иконки - темно-синий */}
                  <div className="bg-blue-100 text-blue-500 p-4 rounded-full shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    {feature.icon}
                  </div>
                  {/* Текст пункта стал темно-серым */}
                  <p className="text-slate-600 text-lg leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            {/* Цветная тень от изображения заменена на стандартную */}
            <img
              src='/images/reliability.jpg' 
              alt={t('reliability.imageAlt')}
              className="rounded-2xl w-full max-w-md shadow-xl hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReliabilitySection;