import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useTranslation } from 'react-i18next'; // ✅ Импортируем для перевода названий
import { Trash2, ShoppingBag, ArrowRight, Lock, Loader2 } from 'lucide-react';

export default function CartPage() { 
  // ✅ Получаем `loading` из контекста, чтобы знать, когда корзина загружается
  const { cart, removeFromCart, updateQuantity, loading } = useCart();
  const { t } = useTranslation(); // ✅ Инициализируем функцию перевода

  // ✅ Расчет итоговой суммы теперь использует `item.product.price`
  const subtotal = cart.reduce((sum, item) => {
    // `item.product.price` приходит с бэкенда как число (или строка-число)
    return sum + parseFloat(item.product.price) * item.quantity;
  }, 0);

  // --- Состояние загрузки ---
  // ✅ Пока данные о корзине грузятся с сервера, показываем спиннер
  if (loading) {
    return (
      <div className="bg-white">
        <div className="container mx-auto max-w-2xl px-4 py-32 text-center flex flex-col items-center">
          <Loader2 className="h-16 w-16 animate-spin text-blue-500" />
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-700">
            Загружаем вашу корзину...
          </h1>
        </div>
      </div>
    );
  }

  // --- Премиальный вид пустой корзины ---
  // ✅ Этот блок теперь показывается только ПОСЛЕ загрузки, если корзина действительно пуста
  if (!loading && cart.length === 0) {
    return (
      <div className="bg-white">
        <div className="container mx-auto max-w-2xl px-4 py-32 text-center">
          <ShoppingBag className="mx-auto h-20 w-20 text-blue-200" />
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Ваша корзина пока пуста
          </h1>
          <p className="mt-4 text-lg text-slate-500">
            Самое время отправиться за покупками и наполнить ее лучшими товарами!
          </p>
          <Link
            to="/shop"
            className="mt-10 inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 font-bold text-white shadow-lg transition-all duration-300 ease-in-out hover:bg-blue-700 hover:scale-105 hover:shadow-xl"
          >
            Начать покупки
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    );
  }

  // --- Премиальный вид корзины с товарами ---
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16 lg:py-20">
        <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">Ваша корзина</h1>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-slate-500">Проверьте ваш заказ и перейдите к оформлению.</p>
        </div>
        
        <div className="flex flex-col lg:flex-row lg:gap-12">
          
          <div className="flex-auto lg:w-3/5">
            <ul className="space-y-6">
              {cart.map((item) => {
                // ✅ Расчет суммы для одной позиции. `item.product.price` - это цена за 1 шт.
                const lineItemTotal = parseFloat(item.product.price) * item.quantity;
                
                return (
                  <li key={item.id} className="flex items-center gap-6 rounded-2xl bg-slate-50 p-6">
                    {/* ✅ Теперь путь к картинке берется из `item.product.image` */}
                    <img src={item.product.image} alt={t(item.product.title)} className="h-32 w-32 flex-shrink-0 rounded-lg object-contain sm:h-40 sm:w-40" />
                    
                    <div className="flex-grow">
                      {/* ✅ Название и цена берутся из вложенного объекта `product` и оборачиваются в `t()` */}
                      <h2 className="text-lg font-bold text-slate-800">{t(item.product.title)}</h2>
                      <p className="mt-1 text-md text-slate-500">${parseFloat(item.product.price).toFixed(2)}</p>
                      
                      <div className="mt-4 flex items-center gap-3">
                        {/* ✅ Функции updateQuantity и removeFromCart используют ID элемента корзины (`item.id`) */}
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 transition hover:bg-slate-200"> − </button>
                        <span className="w-10 text-center text-lg font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 transition hover:bg-slate-200"> + </button>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end justify-between self-stretch">
                        <p className="text-lg font-bold text-slate-800">${lineItemTotal.toFixed(2)}</p>
                        <button onClick={() => removeFromCart(item.id)} className="flex items-center gap-1 text-sm text-slate-400 transition hover:text-red-500">
                           <Trash2 size={16} /> Удалить
                        </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-10 lg:mt-0 lg:w-2/5">
            <div className="rounded-2xl bg-slate-50 p-6 shadow-sm lg:sticky lg:top-28">
              <h2 className="border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">
                Итоги заказа
              </h2>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-slate-600">
                  <span>Промежуточный итог</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Доставка</span>
                  <span className="font-medium text-green-600">Бесплатно</span>
                </div>
              </div>
              <div className="mt-6 flex justify-between border-t-2 border-slate-200 pt-6 font-bold text-xl text-slate-900">
                <span>Итого к оплате:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <button className="mt-8 flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 font-bold text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
                <Lock className="mr-2 h-5 w-5" />
                Безопасное оформление
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}