import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { jobs } from "../data/jobs"; // Убедитесь, что путь к файлу верный

const JobDetailPage = () => {
  const { t } = useTranslation();
  const { jobId } = useParams();
  const job = jobs.find((j) => j.id === jobId);

  if (!job) {
    // Стиль страницы "не найдено" также изменен на светлый
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center text-gray-700 text-2xl px-4 text-center">
        {t("career.notFound")}
      </div>
    );
  }

  // Получаем переведенные массивы
  const responsibilities = t(job.responsibilitiesKey, { returnObjects: true }) || [];
  const requirements = t(job.requirementsKey, { returnObjects: true }) || [];

  return (
    // 1. Фон страницы изменен на светло-серый
    <main className="bg-gray-50 py-12 sm:py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-6">
          {/* 2. Ссылка "назад" стилизована под синий цвет хедера */}
          <Link to="/career" className="text-blue-500 font-medium hover:text-blue-700 transition-colors duration-300">
            ← {t("career.backLink")}
          </Link>
        </div>

        {/* 3. Основной блок сделан белым с тенью и скругленными границами */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 sm:p-12 shadow-md">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-gray-200 pb-6 mb-8">
            <div>
              {/* 4. Текст заголовков сделан темно-серым */}
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{t(job.titleKey)}</h1>
              <p className="text-gray-500 mt-2">{t(job.locationKey)}</p>
            </div>
            {/* 5. Бейдж типа занятости стилизован под синюю палитру */}
            <span className="mt-4 sm:mt-0 text-blue-800 font-semibold bg-blue-100 py-1.5 px-6 rounded-full self-start sm:self-center whitespace-nowrap">
              {t(job.typeKey)}
            </span>
          </div>

          <div className="text-gray-600 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">{t("career.responsibilities")}</h3>
              <ul className="list-disc list-inside space-y-2 pl-2">
                {Array.isArray(responsibilities) && responsibilities.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">{t("career.requirements")}</h3>
              <ul className="list-disc list-inside space-y-2 pl-2">
                {Array.isArray(requirements) && requirements.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">{t("career.conditions")}</h3>
              <p>{t("career.salaryNote")}</p>
            </div>
          </div>

          <div className="text-center mt-12 border-t border-gray-200 pt-8">
            {/* 6. Кнопка "Откликнуться" теперь синяя, с мягкой тенью и анимацией */}
            <a href="mailto:hr@aquabox.com" className="inline-block bg-blue-500 text-white font-bold py-3 px-10 rounded-lg hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              {t("career.applyButton")}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default JobDetailPage;