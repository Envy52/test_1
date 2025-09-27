import { useTranslation } from "react-i18next";

// Компонент логотипа, адаптированный под светлый стиль
const LogoIcon = () => (
  <div className="bg-white border-2 border-blue-400 rounded-lg p-1">
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-blue-500"
    >
      <path
        d="M3 8 C3 8 5 6 8 6 C11 6 13 10 16 10 C19 10 21 8 21 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 16 C3 16 5 14 8 14 C11 14 13 18 16 18 C19 18 21 16 21 16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const Footer = () => {
  const { t } = useTranslation();

  const navItems = [
    { key: "about", href: "#" },
    { key: "shop", href: "#" },
    { key: "career", href: "#" },
    { key: "product", href: "#" },
    { key: "blog", href: "#" },
  ];

  return (
    // Фон футера изменен на светлый, добавлена верхняя граница
    <footer className="relative overflow-hidden bg-slate-50 border-t border-slate-200 py-16">
      {/* Декоративные круги осветлены и сделаны статичными */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-sky-100/50 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>

      {/* Основной текст футера сделан темным */}
      <div className="relative container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-4 text-slate-600">
        <div className="flex items-center md:items-start">
          <div className="flex items-center space-x-3">
            <LogoIcon />
            <div>
              {/* Текст логотипа перекрашен в темные цвета */}
              <span className="text-2xl font-bold text-slate-800">AQUABOX</span>
              <p className="text-sm tracking-widest text-slate-500">
                CLEAR WATER
              </p>
            </div>
          </div>
        </div>

        <div>
          {/* Заголовки стали темными */}
          <h3 className="font-bold text-slate-800 mb-4 text-lg">
            {t("footer.navTitle")}
          </h3>
          <ul className="space-y-2 columns-2">
            {navItems.map((item) => (
              <li key={item.key}>
                {/* Цвет ссылок при наведении изменен на синий */}
                <a
                  href={item.href}
                  className="hover:text-blue-500 transition-colors duration-300"
                >
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-slate-800 mb-4 text-lg">
            {t("footer.contact")}
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:aquabox_support@gmail.com"
                className="hover:text-blue-500 transition-colors duration-300"
              >
                aquabox_support@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+998900211051"
                className="hover:text-blue-500 transition-colors duration-300"
              >
                +998 90 021 10 51
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Текст копирайта сделан светло-серым */}
      <div className="relative mt-10 text-center text-slate-500 text-sm">
        {t("footer.rights")}
      </div>
    </footer>
  );
};

export default Footer;