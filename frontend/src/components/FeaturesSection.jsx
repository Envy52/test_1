import React, { useMemo } from "react";
import { PieChart, TrendingUp, Clock, Donut, BarChart, Circle, AreaChart } from "lucide-react";
import { useTranslation } from "react-i18next";

const FeaturesSection = () => {
  const { t } = useTranslation();

  const cards = useMemo(() => [
    { id: "marketFree", title: t("features.marketFree"), icon: <PieChart size={80} className="text-sky-100" /> },
    { id: "lowEntry", number: 35000000, unit: "сум", title: t("features.lowEntry"), icon: <TrendingUp size={80} className="text-blue-100" /> },
    { id: "works247", title: t("features.works247"), icon: <Clock size={80} className="text-sky-100" /> },
    { id: "yearlyIncome", number: 120, unit: "%", title: t("features.yearlyIncome"), icon: <Donut size={80} className="text-blue-100" /> },
    
    // Эта карточка теперь занимает 2 колонки на больших экранах
    { id: "avgMonthlyIncome", number: 1800000, unit: "сум", title: t("features.avgMonthlyIncome"), icon: <AreaChart size={80} className="text-sky-100"/>, colSpan: "lg:col-span-2"  },
    
    // И эта карточка теперь занимает 2 колонки на больших экранах
    { id: "profit10Machines", number: 45000000, unit: "сум", title: t("features.profit10Machines"), icon: <BarChart size={80} className="text-blue-100" />, colSpan: "lg:col-span-2" },
    
    { id: "minContribution", number: 100, unit: "%", title: t("features.minContribution"), icon: <Circle size={80} className="text-sky-100" /> },
    
    // Эта карточка теперь занимает всю ширину (3 колонки) на больших экранах
    { id: "creditInstallment", number: 0, unit: "%", title: t("features.creditInstallment"), subtitle: t("features.creditSubtitle"), button: t("features.learnMore"), colSpan: "lg:col-span-3" },
  ], [t]); 
  
  return (
    <section className="relative py-20 px-4 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute w-80 h-80 bg-sky-100/50 blur-3xl rounded-full top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-blue-100/50 blur-3xl rounded-full bottom-10 right-10"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800">{t("features.title")}</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">{t("features.description")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`relative p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${card.colSpan || ""}`}
            >
              {card.icon && (
                <div className="absolute bottom-0 right-0 transform translate-x-1/4 translate-y-1/4 z-0">
                  {card.icon}
                </div>
              )}
              <div className="relative z-10 flex flex-col h-full">
                <div className={`flex-grow ${card.number == null ? 'flex flex-col justify-center' : ''}`}>

                  {card.number != null && (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                        {card.number.toLocaleString('fr-FR')}
                      </span>
                      {card.number2 && (
                        <>
                          <span className="text-4xl md:text-5xl font-bold text-blue-500">/</span>
                          <span className="text-4xl md:text-5xl font-bold text-blue-500">
                            {card.number2}
                          </span>
                        </>
                      )}
                      <span className="text-4xl md:text-5xl font-bold text-blue-500 ml-1">{card.unit}</span>
                    </div>
                  )}

                  <p className={
                    card.number == null 
                      ? "text-4xl font-bold text-center bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent"
                      : "mt-2 text-xl font-semibold text-slate-700"
                  }>
                    {card.title}
                  </p>
                  
                  {card.subtitle && <p className="mt-1 text-slate-500">{card.subtitle}</p>}
                </div>
                {card.button && (
                  <a
                    href="#"
                    className="mt-6 bg-blue-500 text-white font-bold py-3 px-6 rounded-full self-start hover:bg-blue-600 transition"
                  >
                    {card.button}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;