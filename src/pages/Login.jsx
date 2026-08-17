import { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Giriş Yapılıyor:", formData);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-emerald-100 p-8">
        {/* Başlık */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-emerald-950">
            Zozis'e Giriş Yap
          </h2>
          <p className="text-sm text-emerald-800/80 mt-1">
            Hesabınıza erişmek için bilgilerinizi girin
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-emerald-900 uppercase tracking-wider mb-1.5">
              E-Posta Adresi
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="zozis@gmail.com"
              required
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-950 placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-emerald-900 uppercase tracking-wider mb-1.5">
              Şifre
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-950 placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all duration-200"
            />
          </div>

          <div className="flex justify-end">
            <a
              href="#forgot"
              className="text-xs font-medium text-emerald-700 hover:text-emerald-900 transition-colors"
            >
              Şifremi unuttum
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 mt-2"
          >
            Giriş Yap
          </button>
        </form>

        {/* Alt Yönlendirme */}
        <div className="text-center mt-6 pt-4 border-t border-emerald-100">
          <p className="text-xs text-emerald-800">
            Hesabınız yok mu?{" "}
            <a
              href="/register"
              className="font-semibold text-emerald-600 hover:text-emerald-800 transition-colors"
            >
              Hemen Kayıt Olun
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
