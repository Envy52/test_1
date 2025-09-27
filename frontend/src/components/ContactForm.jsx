import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

// Компонент поля ввода, адаптированный под светлый стиль
const FormInput = ({ id, label, value, onChange, placeholder, type = "text", required = false, error = false }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`block w-full px-4 py-3 bg-slate-100 border ${error ? "border-red-500" : "border-slate-300"} rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 sm:text-sm transition`}
      />
    </div>
  );
};

// Компонент текстового поля, адаптированный под светлый стиль
const FormTextarea = ({ id, label, value, onChange, placeholder }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <textarea
        id={id}
        name={id}
        rows="4"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="block w-full px-4 py-3 bg-slate-100 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 sm:text-sm transition"
      ></textarea>
    </div>
  );
};

export default function ContactForm() {
  const { t } = useTranslation();

  const [category, setCategory] = useState("clients");
  const [formData, setFormData] = useState({
    name: "",
    city: t("contact.cityDefault"), 
    phone: "",
    comment: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "phone") setPhoneError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.phone.trim().length < 9) {
      setPhoneError(true);
      return;
    }
    console.log("Form data submitted:", { ...formData, category });
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", city: t("contact.cityDefault"), phone: "", comment: "" });
    }, 5000);
  };

  return (
    // Фон страницы изменен на светлый
    <div className="relative min-h-screen w-full flex items-center justify-center p-6 bg-slate-50 overflow-hidden">
      {/* Декоративные круги осветлены */}
      <div className="absolute inset-0">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-blue-100/50 rounded-full blur-3xl"></div>
      </div>

      {/* Контейнер формы сделан белым с рамкой и тенью */}
      <div className="w-full max-w-5xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-xl p-8 md:p-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            {/* Текст перекрашен в темные цвета */}
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">{t("contact.title")}</h2>
            <p className="mt-2 text-2xl md:text-3xl font-semibold text-slate-700 mb-6">{t("contact.subtitle")}</p>
            <p className="text-slate-500 mb-4">{t("contact.selectCategory")}</p>

            {/* Радио-кнопки адаптированы под светлый стиль */}
            <div className="flex items-center space-x-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value="clients"
                  checked={category === "clients"}
                  onChange={(e) => setCategory(e.target.value)}
                  className="sr-only peer"
                />
                <div className="w-6 h-6 border-2 border-slate-400 rounded-full peer-checked:bg-blue-500 peer-checked:border-blue-500 flex items-center justify-center transition">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <span className="ml-3 text-slate-700">{t("contact.forClients")}</span>
              </label>

              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value="partners"
                  checked={category === "partners"}
                  onChange={(e) => setCategory(e.target.value)}
                  className="sr-only peer"
                />
                <div className="w-6 h-6 border-2 border-slate-400 rounded-full peer-checked:bg-blue-500 peer-checked:border-blue-500 flex items-center justify-center transition">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <span className="ml-3 text-slate-700">{t("contact.forPartners")}</span>
              </label>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <FormInput
                id="name"
                label={t("contact.name")}
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t("contact.namePlaceholder")}
                required
              />
              <FormInput
                id="city"
                label={t("contact.city")}
                value={formData.city}
                onChange={handleInputChange}
                placeholder={t("contact.cityPlaceholder")}
              />
              <FormInput
                id="phone"
                label={t("contact.phone")}
                value={formData.phone}
                onChange={handleInputChange}
                placeholder={t("contact.phonePlaceholder")}
                error={phoneError}
              />
              <FormTextarea
                id="comment"
                label={t("contact.comment")}
                value={formData.comment}
                onChange={handleInputChange}
                placeholder={t("contact.commentPlaceholder")}
              />

              {isSubmitted && <p className="text-green-600 font-medium">{t("contact.successMessage")}</p>}

              {/* Кнопка приведена к единому стилю */}
              <button
                type="submit"
                className="w-full flex items-center justify-center px-6 py-4 text-lg font-semibold rounded-full text-white 
                   bg-blue-500 hover:bg-blue-600
                   shadow-lg hover:shadow-xl hover:-translate-y-1
                   transition-all duration-300"
              >
                {t("contact.sendButton")}
                <ArrowRight className="w-5 h-5 ml-3" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}