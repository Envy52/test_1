// 1. Импортируйте Link
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom"; // <--- ДОБАВЬТЕ ЭТОТ ИМПОРТ

const Register = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/auth/register", form);
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("role", res.data.user.role);
      setMessage("Регистрация успешна!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Ошибка");
    }
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-white min-h-screen flex items-center justify-center">
      {/* ... ваш код для фона ... */}
      <div className="absolute inset-0">
        <div className="absolute -top-24 -left-20 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-20 w-96 h-96 bg-blue-100/50 rounded-3xl"></div>
      </div>
      <div className="relative w-full max-w-md bg-slate-50 border border-slate-200 rounded-3xl p-10 shadow-xl">
        <h2 className="text-4xl font-extrabold text-slate-800 mb-8 text-center">Регистрация</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* ... ваши поля input и кнопка ... */}
           <input type="email" name="email" placeholder="Email" onChange={handleChange}
                 className="w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400" required />
          <input type="password" name="password" placeholder="Пароль" onChange={handleChange}
                 className="w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400" required />
          <button type="submit" className="w-full bg-blue-500 text-white font-semibold py-4 rounded-xl hover:bg-blue-600 transition">
            Зарегистрироваться
          </button>
        </form>

        {/* 2. Добавьте ссылку для возврата на сайт */}
        <div className="text-center mt-6">
          <Link to="/" className="text-blue-500 hover:text-blue-700 hover:underline transition">
            Вернуться на сайт
          </Link>
        </div>

        {message && <p className="mt-4 text-center text-red-500">{message}</p>}
      </div>
    </section>
  );
};

export default Register;