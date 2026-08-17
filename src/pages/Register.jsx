import { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    useCase: "student", // 'personal' | 'student' | 'developer'
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Şifreler eşleşmiyor!");
      return;
    }
    console.log("Kayıt Verileri:", formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50/20 px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-emerald-100 p-8">
        {/* Başlık */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-emerald-950">
            Zozis'e Kayıt Ol
          </h2>
          <p className="text-sm text-emerald-800/80 mt-1">
            Notlarınızı düzenlemeye ve saklamaya başlayın
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-emerald-900 uppercase tracking-wider mb-1">
              Ad Soyad
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="zozis"
              required
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-950 placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-emerald-900 uppercase tracking-wider mb-1">
              E-Posta Adresi
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="zozis@gmail.com.com"
              required
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-950 placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-emerald-900 uppercase tracking-wider mb-1">
              Şifre
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-950 placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-emerald-900 uppercase tracking-wider mb-1">
              Şifre Tekrarı
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-950 placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Not Alma Amacı */}
          <div>
            <label className="block text-xs font-semibold text-emerald-900 uppercase tracking-wider mb-1">
              Kullanım Amacı
            </label>
            <select
              name="useCase"
              value={formData.useCase}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="student">Ders / Okul Notları</option>
              <option value="developer">Yazılım / Kod Notları</option>
              <option value="personal">Kişisel Günlük & Notlar</option>
            </select>
          </div>

          {/* Sözleşme Onayı */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="agreeTerms"
              id="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              required
              className="rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="agreeTerms" className="text-xs text-emerald-800">
              Kullanım şartlarını kabul ediyorum.
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-md transition-all mt-2"
          >
            Hesap Oluştur
          </button>
        </form>

        {/* Giriş Sayfası Yönlendirmesi */}
        <div className="text-center mt-6 pt-4 border-t border-emerald-100">
          <p className="text-xs text-emerald-800">
            Zaten hesabınız var mı?{" "}
            <a
              href="/login"
              className="font-semibold text-emerald-600 hover:text-emerald-800 transition-colors"
            >
              Giriş Yap
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
