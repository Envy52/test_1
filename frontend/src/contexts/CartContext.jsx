import React, { createContext, useState, useContext, useEffect } from'react';
import axios from 'axios';

// 1. НАСТРАИВАЕМ API-КЛИЕНТ ДЛЯ NESTJS
const apiClient = axios.create({
  baseURL: 'http://localhost:3000', // Указываем адрес вашего NestJS-сервера
});

// Используем "перехватчик" (interceptor) для автоматического добавления токена в каждый запрос
apiClient.interceptors.request.use(
  (config) => {
    // Перед отправкой запроса получаем токен из localStorage
    const token = localStorage.getItem('token');
    if (token) {
      // Если токен есть, добавляем его в заголовок Authorization
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null); // Начальное состояние null, пока не загрузим
  const [loading, setLoading] = useState(true);

  // ЗАГРУЗКА КОРЗИНЫ С СЕРВЕРА ПРИ ЗАГРУЗКЕ ПРИЛОЖЕНИЯ
  useEffect(() => {
    const fetchCart = async () => {
      // Проверяем, есть ли токен. Если нет, пользователь не вошел в систему, корзину не грузим.
      const token = localStorage.getItem('token');
      if (!token) {
        setCart({ items: [] }); // Устанавливаем пустую корзину для анонимного пользователя
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        // Запрос на эндпоинт для получения корзины текущего пользователя
        const response = await apiClient.get('/cart');
        setCart(response.data);
      } catch (error) {
        console.error("Ошибка при загрузке корзины с сервера:", error);
        // Если, например, токен истек (ошибка 401), устанавливаем пустую корзину
        setCart({ items: [] });
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []); // Пустой массив зависимостей = выполнить один раз

  // ДОБАВЛЕНИЕ ТОВАРА В КОРЗИНУ
  const addToCart = async (productId, quantity = 1) => {
    try {
      // Запрос на добавление товара. Сервер должен обработать логику (создать новый или обновить существующий)
      const response = await apiClient.post('/cart/items', {
        productId,
        quantity,
      });
      // Обновляем состояние корзины данными, которые вернул сервер
      setCart(response.data);
    } catch (error) {
      console.error("Ошибка при добавлении товара в корзину:", error);
    }
  };

  // УДАЛЕНИЕ ТОВАРА ИЗ КОРЗИНЫ
  const removeFromCart = async (cartItemId) => {
    try {
      // Запрос на удаление элемента корзины по его ID
      const response = await apiClient.delete(`/cart/items/${cartItemId}`);
      // Обновляем состояние корзины
      setCart(response.data);
    } catch (error) {
      console.error("Ошибка при удалении товара из корзины:", error);
    }
  };

  // ОБНОВЛЕНИЕ КОЛИЧЕСТВА ТОВАРА
  const updateQuantity = async (cartItemId, quantity) => {
    if (quantity < 1) {
      return removeFromCart(cartItemId);
    }
    try {
      // Запрос на изменение количества
      const response = await apiClient.patch(`/cart/items/${cartItemId}`, { quantity });
      // Обновляем состояние корзины
      setCart(response.data);
    } catch (error) {
      console.error("Ошибка при обновлении количества товара:", error);
    }
  };

  // Подсчет общего количества товаров
  const itemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const value = {
    cart,
    items: cart?.items || [], // Для удобного доступа к массиву товаров
    itemCount,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}