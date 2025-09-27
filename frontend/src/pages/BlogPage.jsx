import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const BlogPage = () => {
  const { t } = useTranslation();

  return (
    <main className="relative bg-slate-50 min-h-screen py-20 px-4 overflow-hidden">
      {/* Декоративные круги осветлены */}
      <div className="absolute -top-20 right-1/4 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl"></div>

      <div className="container mx-auto relative z-10 max-w-4xl">
        <div className="mb-8">
          {/* Ссылка "Назад" в новом стиле */}
          <Link to="/" className="text-blue-500 hover:text-blue-600 transition-colors font-semibold">
            ← {t("blog.backLink")}
          </Link>
        </div>

        {/* Основной блок статьи в светлом стиле */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl">
          <article className="text-slate-600">
            {/* Заголовок и текст статьи перекрашены */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-6">
              {t("blog.title")}
            </h1>
            <p className="mb-4 leading-relaxed">
              {t("blog.paragraph1")}
            </p>
            <p className="leading-relaxed">
              {t("blog.paragraph2")}
            </p>
          </article>

          <div className="mt-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              {t("blog.videoTitle")}
            </h2>
            {/* Плейсхолдер для видео в светлом стиле */}
            <div className="aspect-video w-full bg-slate-100 border border-slate-200 rounded-2xl flex items-center justify-center">
              <div className="text-center text-slate-500">
                <svg className="mx-auto h-12 w-12" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <p className="mt-2 font-semibold">{t("blog.videoPlaceholder")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default BlogPage;