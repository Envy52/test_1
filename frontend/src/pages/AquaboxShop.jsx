import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "../contexts/CartContext";
import axios from "axios";

const API_URL = "http://localhost:3000/products";

export default function AquaboxShop() {
  const { t } = useTranslation();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Для создания/редактирования товара
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    image: "",
    hover_description: "",
  });

  useEffect(() => {
    const role = localStorage.getItem("role");
    setIsAdmin(role === "admin");

    const fetchProducts = async () => {
      try {
        const response = await axios.get(API_URL);
        const formatted = response.data.map((p) => ({
          ...p,
          priceString: `${parseFloat(p.price).toFixed(0)}$`,
        }));
        setProducts(formatted);
      } catch (err) {
        setError("Не удалось загрузить товары. Проверьте Nest-сервер.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const token = localStorage.getItem("token");

  // Создать или обновить товар (Admin)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        // Редактирование
        const res = await axios.put(`${API_URL}/${editingProduct.id}`, newProduct, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProducts(products.map(p => p.id === editingProduct.id ? res.data : p));
        setEditingProduct(null);
      } else {
        // Создание
        const res = await axios.post(API_URL, newProduct, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProducts([...products, res.data]);
      }
      setNewProduct({ title: "", price: "", image: "", hover_description: "" });
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении товара");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить этот товар?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Ошибка при удалении товара");
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setNewProduct({
      title: product.title,
      price: product.price,
      image: product.image,
      hover_description: product.hover_description,
    });
  };

  if (loading) return <section className="py-20 px-4 text-center">Загрузка товаров...</section>;
  if (error) return <section className="py-20 px-4 text-center text-red-500">{error}</section>;

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-slate-50">
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>

      {/* Admin: форма создания/редактирования */}
      {isAdmin && (
        <form className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg space-y-4 mb-8" onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-slate-800">{editingProduct ? "Редактировать товар" : "Создать новый товар"}</h2>
          <input placeholder="Название" className="w-full p-3 border rounded-xl"
            value={newProduct.title} onChange={(e) => setNewProduct({...newProduct, title: e.target.value})} required />
          <input placeholder="Цена" className="w-full p-3 border rounded-xl"
            value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} required />
          <input placeholder="Ссылка на изображение" className="w-full p-3 border rounded-xl"
            value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} />
          <textarea placeholder="Описание при наведении" className="w-full p-3 border rounded-xl"
            value={newProduct.hover_description} onChange={(e) => setNewProduct({...newProduct, hover_description: e.target.value})} />
          <div className="flex gap-4">
            <button type="submit" className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition">{editingProduct ? "Сохранить" : "Создать"}</button>
            {editingProduct && <button type="button" onClick={() => { setEditingProduct(null); setNewProduct({title:"",price:"",image:"",hover_description:""}); }} className="bg-gray-300 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-400 transition">Отмена</button>}
          </div>
        </form>
      )}

      <div className="relative max-w-7xl mx-auto grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(350px,1fr))]">
        {products.map((product) => (
          <div key={product.id} className="relative group bg-white border border-slate-200 rounded-3xl p-6 flex flex-col items-center text-center shadow-lg overflow-hidden">
            <img src={product.image} alt={t(product.title)} className="w-full h-auto max-h-[250px] object-contain rounded-xl transition-transform duration-300 group-hover:scale-105" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">{t(product.title)}</h2>

            {isAdmin && (
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button onClick={() => handleEdit(product)} className="text-green-500 font-bold hover:text-green-600">Редактировать</button>
                <button onClick={() => handleDelete(product.id)} className="text-red-500 font-bold hover:text-red-600">Удалить</button>
              </div>
            )}

            {!isAdmin && (
              <button onClick={() => setSelectedProduct({...product, quantity:1})} className="relative z-20 mt-3 bg-blue-500 text-white font-bold py-2 px-6 rounded-full shadow-md hover:bg-blue-600 hover:scale-105 transition-all duration-300">
                Заказать
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
