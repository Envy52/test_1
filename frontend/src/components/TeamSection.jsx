// src/components/TeamSection.jsx

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const TeamSection = () => {
  const { t } = useTranslation();

  return (
    // 1. Внешний фон секции - белый, как у WaterQualitySection
    <section className="py-20 px-4 relative overflow-hidden bg-white">
      {/* Декоративные фоновые элементы для консистентности */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-100/50 rounded-full blur-3xl"></div>
      </div>

      {/* 2. Внутренний контейнер-карточка со светло-серым фоном, рамкой и тенью */}
      <div className="relative container mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-10 sm:p-14 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          
          {/* 3. Левая колонка с большим заголовком */}
          <div className="lg:col-span-1">
            <h3 className="text-5xl md:text-6xl font-extrabold text-slate-800">
              {t('team.title1')} <br /> {t('team.title2')}
            </h3>
          </div>

          {/* 4. Правая колонка с описанием и кнопкой */}
          <div className="lg:col-span-2 space-y-8">
            <p className="text-xl text-slate-600 leading-relaxed">
              {t('team.description1')}{" "}
              <span className="font-semibold text-slate-700">
                {t('team.highlight')}
              </span>{" "}
              {t('team.description2')}
            </p>
            
            {/* Кнопка стилизована под общую синюю палитру */}
            <div>
              <Link 
                to="/career" 
                className="inline-block bg-blue-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {t('team.button')}
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TeamSection;