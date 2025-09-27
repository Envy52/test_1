import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  // если юзер не админ — отправляем на главную
  useEffect(() => {
    if (role !== "admin") {
      navigate("/");
    }
  }, [role, navigate]);

  // загрузка пользователей
  useEffect(() => {
    axios
      .get("http://localhost:3000/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUsers(res.data))
      .catch((err) => setError(err.response?.data?.message || "Ошибка"));
  }, [token]);

  // смена роли
  const updateRole = async (id, role) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/users/${id}/role`,
        { role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, role: res.data.role } : u))
      );
    } catch (err) {
      setError(err.response?.data?.message || "Ошибка при смене роли");
    }
  };

  // удаление пользователя
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Ошибка при удалении");
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">Управление пользователями</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <table className="w-full border border-slate-300 rounded-lg shadow">
        <thead className="bg-slate-100">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Роль</th>
            <th className="border px-4 py-2">Действия</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="text-center">
              <td className="border px-4 py-2">{u.id}</td>
              <td className="border px-4 py-2">{u.email}</td>
              <td className="border px-4 py-2">{u.role}</td>
              <td className="border px-4 py-2 flex justify-center gap-3">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  onClick={() =>
                    updateRole(u.id, u.role === "admin" ? "user" : "admin")
                  }
                >
                  Сменить роль
                </button>
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() => deleteUser(u.id)}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersPage;
