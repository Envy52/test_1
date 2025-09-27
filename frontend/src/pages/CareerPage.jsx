import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const API_URL = "http://localhost:3000/api/v1/jobs"; // путь на Nest

const CareerPage = () => {
  const { t } = useTranslation();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Для создания/редактирования вакансий
  const [editingJob, setEditingJob] = useState(null);
  const [newJob, setNewJob] = useState({
    titleKey: "",
    typeKey: "",
    locationKey: "",
    summaryKey: "",
  });

  useEffect(() => {
    const role = localStorage.getItem("role");
    setIsAdmin(role === "admin");

    const fetchJobs = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Ошибка при загрузке вакансий");
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.error(err);
        setError("Не удалось загрузить вакансии с сервера");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingJob) {
        // Редактирование
        const res = await fetch(`${API_URL}/${editingJob.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newJob),
        });
        const updatedJob = await res.json();
        setJobs(jobs.map(j => j.id === editingJob.id ? updatedJob : j));
        setEditingJob(null);
      } else {
        // Создание
        const res = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newJob),
        });
        const createdJob = await res.json();
        setJobs([...jobs, createdJob]);
      }
      setNewJob({ titleKey: "", typeKey: "", locationKey: "", summaryKey: "" });
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении вакансии");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить эту вакансию?")) return;
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(jobs.filter(j => j.id !== id));
    } catch (err) {
      console.error(err);
      alert("Ошибка при удалении вакансии");
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setNewJob({
      titleKey: job.titleKey,
      typeKey: job.typeKey,
      locationKey: job.locationKey,
      summaryKey: job.summaryKey,
    });
  };

  if (loading) return <p className="text-center py-20">Загрузка...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;

  return (
    <main className="relative bg-slate-50 min-h-screen py-20 px-4 overflow-hidden">
      <div className="space-y-8 max-w-4xl mx-auto">

        {/* Admin: форма создания/редактирования вакансий */}
        {isAdmin && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg space-y-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-800">{editingJob ? "Редактировать вакансию" : "Создать новую вакансию"}</h2>
            <input placeholder="titleKey" className="w-full p-3 border rounded-xl"
              value={newJob.titleKey} onChange={(e) => setNewJob({...newJob, titleKey: e.target.value})} required />
            <input placeholder="typeKey" className="w-full p-3 border rounded-xl"
              value={newJob.typeKey} onChange={(e) => setNewJob({...newJob, typeKey: e.target.value})} required />
            <input placeholder="locationKey" className="w-full p-3 border rounded-xl"
              value={newJob.locationKey} onChange={(e) => setNewJob({...newJob, locationKey: e.target.value})} required />
            <textarea placeholder="summaryKey" className="w-full p-3 border rounded-xl"
              value={newJob.summaryKey} onChange={(e) => setNewJob({...newJob, summaryKey: e.target.value})} required />
            <div className="flex gap-4">
              <button type="submit" className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition">{editingJob ? "Сохранить" : "Создать"}</button>
              {editingJob && <button type="button" onClick={() => { setEditingJob(null); setNewJob({ titleKey: "", typeKey: "", locationKey: "", summaryKey: "" }) }} className="bg-gray-300 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-400 transition">Отмена</button>}
            </div>
          </form>
        )}

        {/* Список вакансий */}
        {jobs.map((job) => (
          <div key={job.id} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
              <h2 className="text-2xl font-bold text-slate-800">{t(job.titleKey)}</h2>
              <span className="mt-2 sm:mt-0 text-blue-700 font-semibold bg-blue-100 py-1 px-3 rounded-full text-sm">
                {t(job.typeKey)}
              </span>
            </div>
            <p className="text-slate-500 mt-2">{t(job.locationKey)}</p>
            <p className="mt-4 text-slate-600 leading-relaxed">{t(job.summaryKey)}</p>

            {isAdmin && (
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button onClick={() => handleEdit(job)} className="text-green-500 font-bold hover:text-green-600">Редактировать</button>
                <button onClick={() => handleDelete(job.id)} className="text-red-500 font-bold hover:text-red-600">Удалить</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
};

export default CareerPage;
