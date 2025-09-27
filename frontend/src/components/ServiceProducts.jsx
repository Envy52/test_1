import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const ServiceProducts = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-white">
      {/* Декоративные круги */}
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>

      {/* Основной контейнер */}
      <div className="relative container mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-10 sm:p-14 shadow-xl">
        
        {/* Новая двухколоночная структура с выравниванием по низу */}
        <div className="flex flex-col md:flex-row gap-12 justify-between md:items-end">
          
          {/* Левая колонка (заголовок и карточка) */}
          <div className="flex-grow space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-4">
                {t("serviceProducts.title")}
              </h2>
              <a
                href="#"
                className="text-blue-500 font-semibold hover:text-blue-600 transition-colors"
              >
                {t("serviceProducts.link")}
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 max-w-md">
              <img
                src="/images/serviceproducts.png"
                alt={t("serviceProducts.productName")}
                className="w-full object-contain"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  {t("serviceProducts.productName")}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {t("serviceProducts.description")}
                </p>
              </div>
            </div>
          </div>

          {/* Правая колонка (кнопка) */}
          <div className="flex-shrink-0">
            <button
              className="bg-blue-500 text-white font-bold py-4 px-8 rounded-full 
               flex items-center space-x-3 
               transition-all duration-300 
               shadow-lg hover:shadow-xl hover:bg-blue-600 hover:-translate-y-1"
            >
              <span>{t("serviceProducts.button")}</span>
              <ArrowUpRight size={22} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServiceProducts;