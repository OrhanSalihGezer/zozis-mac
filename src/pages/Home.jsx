import { Link } from "react-router-dom";
import {
  FaRoute,
  FaCheckCircle,
  FaFire,
  FaMapMarkedAlt,
  FaMagic,
  FaLayerGroup,
  FaArrowRight,
  FaPencilAlt,
  FaStar,
  FaStickyNote,
} from "react-icons/fa";

const Home = () => {
  return (
    <div className="relative w-full min-h-screen bg-emerald-50/40 overflow-hidden py-8">
      {/* --- CANLI & ANİMASYONLU ARKA PLAN KATMANI --- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* 1. Izgara / Çizgili Kağıt Deseni (Not Defteri Havası) */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(#10b981 1px, transparent 1px)`,
            backgroundSize: `24px 24px`,
          }}
        ></div>

        {/* 2. Arka Planda Yavaşça Süzülen Dalgalı Yol Çizgisi */}
        <svg
          className="absolute top-10 left-0 w-full h-[800px] opacity-15 stroke-emerald-600 animate-[pulse_6s_infinite]"
          viewBox="0 0 1440 600"
          fill="none"
          strokeWidth="6"
          strokeDasharray="12 12"
        >
          <path d="M-100,100 C300,300 600,0 900,200 C1200,400 1500,100 1700,300" />
        </svg>

        {/* 3. Yüzen & Dönüşen Tatlı Not İkonları (Floating Elements) */}
        <div className="absolute top-20 left-[8%] text-emerald-300 text-3xl opacity-40 animate-bounce [animation-duration:4s]">
          <FaStickyNote />
        </div>

        <div className="absolute top-1/3 right-[10%] text-emerald-400 text-2xl opacity-35 animate-bounce [animation-duration:5s]">
          <FaPencilAlt />
        </div>

        <div className="absolute bottom-1/4 left-[12%] text-amber-300 text-3xl opacity-50 animate-pulse">
          <FaStar />
        </div>

        {/* 4. Yumuşak Işık Parlamaları (Glow Backgrounds) */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl"></div>
      </div>

      {/* --- ANA İÇERİK --- */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 space-y-16">
        {/* 1. HERO / KARŞILAMA ALANI */}
        <div className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 rounded-3xl p-8 md:p-12 text-white shadow-xl overflow-hidden border border-emerald-500/30">
          {/* Hero Arka Plan Yol İzi */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 400"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray="16 16"
            >
              <path d="M 0,200 Q 250,50 500,200 T 1000,200" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Sol İçerik */}
            <div className="md:col-span-7 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-500/30 border border-emerald-300/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-200 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping"></span>
                Zozis Not Yolculuğu
              </div>

              <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">
                Not Tutma Rutinini <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-teal-200">
                  Haritaya Dönüştür.
                </span>
              </h1>

              <p className="text-emerald-100/90 text-sm md:text-base leading-relaxed max-w-lg">
                Sıradan liste ve klasörlerden sıyrıl. Günlük notlarını harita
                üzerinde adım adım ilerleyen bir macera gibi takip et ve
                tamamla.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                <Link
                  to="/NotesPath"
                  className="w-full sm:w-auto bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold px-7 py-3.5 rounded-2xl shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 group text-base"
                >
                  Not Yoluna Başla
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform text-sm" />
                </Link>
              </div>
            </div>

            {/* Sağ Önizleme Kartı */}
            <div className="md:col-span-5 relative flex items-center justify-center">
              <div className="absolute -top-3 -right-2 w-52 h-64 bg-emerald-500/20 rounded-2xl border border-white/10 rotate-6 backdrop-blur-sm hidden sm:block"></div>

              <div className="w-full max-w-xs bg-emerald-900/50 border border-emerald-400/40 backdrop-blur-md rounded-2xl p-5 shadow-2xl space-y-4 -rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between pb-3 border-b border-emerald-500/30">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                    <span className="text-xs font-bold text-emerald-200">
                      Bugünün Durak Noktası
                    </span>
                  </div>
                  <span className="text-[10px] bg-emerald-400/20 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-400/30">
                    Adım 05
                  </span>
                </div>

                <div className="bg-emerald-800/50 p-3 rounded-xl border border-emerald-500/30 space-y-2">
                  <p className="text-xs font-bold text-emerald-100">
                    Ders Notları & Proje
                  </p>
                  <div className="w-full bg-emerald-950/60 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full w-3/4 rounded-full"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-emerald-200 pt-1">
                  <span className="flex items-center gap-1">
                    <FaCheckCircle className="text-emerald-400" /> 3 Görev Bitti
                  </span>
                  <span className="flex items-center gap-1">
                    <FaFire className="text-amber-400" /> 5 Gün Seri
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. İSTATİSTİK ŞERİDİ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-emerald-200/80 shadow-sm flex items-center gap-4 hover:border-emerald-400 hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-2xl flex items-center justify-center text-xl shrink-0">
              <FaCheckCircle />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-emerald-800/60 uppercase"></p>
              <h4 className="text-xl font-black text-emerald-950">
                {" "}
                Not Durumu
              </h4>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-emerald-200/80 shadow-sm flex items-center gap-4 hover:border-emerald-400 hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-amber-500/10 text-amber-600 rounded-2xl flex items-center justify-center text-xl shrink-0">
              <FaFire />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-emerald-800/60 uppercase"></p>
              <h4 className="text-xl font-black text-emerald-950">
                Aktif Seri
              </h4>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-emerald-200/80 shadow-sm flex items-center gap-4 hover:border-emerald-400 hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-teal-500/10 text-teal-600 rounded-2xl flex items-center justify-center text-xl shrink-0">
              <FaRoute />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-emerald-800/60 uppercase"></p>
              <h4 className="text-xl font-black text-emerald-950">
                Haftalık Yol
              </h4>
            </div>
          </div>
        </div>

        {/* 3. ÖZELLİKLER BÖLÜMÜ */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold tracking-widest text-emerald-700 bg-emerald-100/90 px-3 py-1 rounded-full uppercase border border-emerald-200">
              Özellikler
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-emerald-950">
              Neden Zozis Not Yolu?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/80 backdrop-blur-md p-7 rounded-3xl border border-emerald-200/80 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all space-y-4 group">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                <FaMapMarkedAlt />
              </div>
              <h3 className="font-bold text-emerald-950 text-lg">
                Görsel Harita Akışı
              </h3>
              <p className="text-xs text-emerald-800/70 leading-relaxed">
                Klasik klasör ağaçları yerine notlarını birbirine bağlı duraklar
                şeklinde gör. Nerede olduğunu ve nereye gittiğini unutma.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-7 rounded-3xl border border-emerald-200/80 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all space-y-4 group">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                <FaMagic />
              </div>
              <h3 className="font-bold text-emerald-950 text-lg">
                Hızlı & Pratik Müdahale
              </h3>
              <p className="text-xs text-emerald-800/70 leading-relaxed">
                Sayfa değiştirmeden modal (açılır pencere) üzerinden notlarını
                anında güncelle. Zaman kaybetmeden rotana devam et.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-7 rounded-3xl border border-emerald-200/80 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all space-y-4 group">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                <FaLayerGroup />
              </div>
              <h3 className="font-bold text-emerald-950 text-lg">
                Sadece Güne Odaklan
              </h3>
              <p className="text-xs text-emerald-800/70 leading-relaxed">
                Geçmişin kalabalığı ve geleceğin stresi yok. Haritada o günün
                üzerine tıkla ve sadece odaklanman gereken notu yönet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
