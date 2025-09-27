import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const ArticlesSection = () => {
  const { t } = useTranslation();
  const articles = t("articles.items", { returnObjects: true });

  return (
    // Фон секции изменен на белый
    <div className="relative bg-white py-16 sm:py-24 px-4 overflow-hidden">
      {/* Декоративные круги осветлены */}
      <div className="absolute top-10 left-20 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl"></div>

      <div className="relative container mx-auto max-w-5xl">
        {/* Заголовок и ссылка перекрашены, граница стала светлой */}
        <div className="flex justify-between items-center mb-10 border-b border-slate-200 pb-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">
            {t("articles.sectionTitle")}
          </h2>
          <a 
            href="#" 
            className="text-blue-500 font-semibold hover:text-blue-600 transition-colors"
          >
            {t("articles.viewAll")}
          </a>
        </div>

        <div className="space-y-8">
          {articles.map((article, index) => (
            <a 
              key={index} 
              href={article.link} 
              className="block group transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Граница-разделитель стала светлой */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center border-b border-slate-200 pb-8">
                
                {/* Цвет даты изменен на серый */}
                <div className="sm:col-span-2 text-slate-500 font-medium text-lg">
                  {article.date}
                </div>
                
                <div className="sm:col-span-3">
                  {/* Тень при наведении заменена на стандартную */}
                  <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <img 
                      src={article.imageUrl || "/images/article.jpg"} 
                      alt={article.title} 
                      className="w-full h-full object-cover aspect-square sm:aspect-auto"
                    />
                  </div>
                </div>
                
                <div className="sm:col-span-6">
                  {/* Текст и цвет при наведении обновлены */}
                  <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-500 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                
                <div className="sm:col-span-1 flex justify-end">
                  {/* Цвет иконки при наведении обновлен */}
                  <ArrowUpRight 
                    className="w-8 h-8 text-gray-400 group-hover:text-blue-500 transition-colors" 
                  />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticlesSection;