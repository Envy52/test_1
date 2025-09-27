import { Link } from "react-router-dom";
import { Youtube, Instagram, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState, useRef, useEffect } from "react";
import { useCart } from '../contexts/CartContext';
import ReactCountryFlag from "react-country-flag";

const LogoIcon = () => (
  <div className="bg-white border-2 border-blue-400 rounded-lg p-1">
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-500">
      <path d="M3 8 C3 8 5 6 8 6 C11 6 13 10 16 10 C19 10 21 8 21 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 16 C3 16 5 14 8 14 C11 14 13 18 16 18 C19 18 21 16 21 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const CombinedHeader = () => {
  const { itemCount } = useCart();
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: "ru", label: "RU", flag: "RU" },
    { code: "en", label: "EN", flag: "GB" },
    { code: "tr", label: "TR", flag: "TR" },
    { code: "uz", label: "UZ", flag: "UZ" }
  ];

  const currentLang = languages.find(lang => lang.code === i18n.language) || languages[0];

  const navLinks = [
    { href: "/", textKey: "nav.about" },
    { href: "/shop", textKey: "nav.shop" },
    { href: "/product", textKey: "nav.product" },
    { href: "/career", textKey: "nav.career" },
    { href: "/blog", textKey: "nav.blog" }
  ];

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem("language", code);
    setIsLangOpen(false);
  };

  // Закрытие дропдауна при клике вне
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4 flex items-center justify-between py-4">
        <Link to="/" className="flex items-center space-x-3">
          <LogoIcon />
          <div className="text-left">
            <span className="text-2xl font-bold text-gray-800">{t("header.title")}</span>
            <p className="text-sm tracking-widest text-gray-500">{t("header.subtitle")}</p>
          </div>
        </Link>

        <nav className="hidden md:flex space-x-8">
          {navLinks.map(link => (
            <Link key={link.textKey} to={link.href} className="text-gray-700 font-medium hover:text-blue-500 transition-colors duration-300">
              {t(link.textKey)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          {/* --- Дропдаун выбора языка --- */}
          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsLangOpen(!isLangOpen)} className="px-3 py-2 bg-blue-50 rounded-lg hover:bg-blue-100 font-semibold text-blue-700 flex items-center space-x-2 transition">
              <ReactCountryFlag countryCode={currentLang.flag} svg style={{ width: "20px", height: "14px" }} />
              <span>{currentLang.label}</span>
            </button>
            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-50">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-left text-gray-700 hover:bg-blue-100 transition-colors"
                  >
                    <ReactCountryFlag countryCode={lang.flag} svg style={{ width: "20px", height: "14px" }} />
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/login" className="px-4 py-2 font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition">Вход</Link>
          <Link to="/register" className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">Регистрация</Link>

          <Link to="/cart" className="relative text-gray-500 hover:text-blue-500 transition-colors duration-300">
            <CartIcon />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-blue-500">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7"/>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden flex flex-col items-center py-4 border-t border-gray-200 space-y-4">
          {navLinks.map(link => (
            <Link key={link.textKey} to={link.href} className="text-gray-700 font-medium hover:text-blue-500">{t(link.textKey)}</Link>
          ))}
          <div className="flex space-x-4">
            <Link to="/login" className="px-4 py-2 font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition">Вход</Link>
            <Link to="/register" className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">Регистрация</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default CombinedHeader;
