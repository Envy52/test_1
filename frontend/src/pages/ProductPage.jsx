import { useTranslation } from "react-i18next";
import { Filter, ShieldCheck, LifeBuoy, Users } from "lucide-react";

export default function ProductPage() {
  const { t } = useTranslation();

  const features = [
    { icon: <Filter size={36} className="text-blue-500" />, title: t("productPage.features.feature1.title"), description: t("productPage.features.feature1.description") },
    { icon: <ShieldCheck size={36} className="text-blue-500" />, title: t("productPage.features.feature2.title"), description: t("productPage.features.feature2.description") },
    { icon: <LifeBuoy size={36} className="text-blue-500" />, title: t("productPage.features.feature3.title"), description: t("productPage.features.feature3.description") },
    { icon: <Users size={36} className="text-blue-500" />, title: t("productPage.features.feature4.title"), description: t("productPage.features.feature4.description") },
  ];

  return (
    <div className="bg-slate-50 py-20 relative overflow-hidden">
      {/* Декоративные круги осветлены */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-sky-100/50 blur-3xl rounded-full"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-100/50 blur-3xl rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Верхний блок в светлом стиле */}
        <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 mb-24 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start">
            <div className="md:w-2/3">
              {/* Акцентные элементы перекрашены в синий */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                <p className="font-semibold text-blue-500 tracking-wider">{t("productPage.label")}</p>
              </div>
              {/* Текст стал темным, тени убраны */}
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight">
                {t("productPage.heading")}
              </h1>
            </div>
            <div className="md:w-1/3 mt-8 md:mt-2 md:pl-8">
              <p className="text-slate-600 text-lg">{t("productPage.subheading")}</p>
            </div>
          </div>
        </section>

        <section>
          {/* Заголовок с обновленным градиентом */}
          <h2 className="text-4xl font-extrabold text-center mb-12 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            {t("productPage.features.heading")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              // Карточки в светлом стиле
              <div key={index} className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-2 group">
                <div className="mb-5 transform transition-transform duration-300 group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}