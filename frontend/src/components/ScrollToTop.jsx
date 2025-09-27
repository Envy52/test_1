// src/components/ScrollToTop.jsx

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  // Получаем текущий путь (например, "/", "/career", "/blog")
  const { pathname } = useLocation();

  // Используем хук useEffect, который сработает каждый раз, когда pathname изменится
  useEffect(() => {
    // Выполняем команду прокрутки окна браузера в координаты (0, 0) - самый верх
    window.scrollTo(0, 0);
  }, [pathname]); // Зависимость от pathname гарантирует, что эффект сработает только при смене URL

  // Этот компонент ничего не отображает на странице
  return null;
};

export default ScrollToTop;