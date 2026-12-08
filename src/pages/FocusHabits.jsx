import { useEffect, useMemo, useState } from "react";
import { Check, Play, Pause, RotateCcw, Plus, Trash2, Timer, Flame } from "lucide-react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";

const todayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};
const storageKey = (uid) => `zozis_focus_habits_${uid}`;
const readLocal = (uid) => {
  try { return JSON.parse(localStorage.getItem(storageKey(uid)) || "{\"habits\":[],\"sessions\":0}"); }
  catch { return { habits: [], sessions: 0 }; }
};

export default function FocusHabits() {
  const uid = auth.currentUser?.uid || auth.currentUser?.email || "guest";
  const [data, setData] = useState(() => readLocal(uid));
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [mode, setMode] = useState("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const duration = mode === "focus" ? 25 * 60 : 5 * 60;

  useEffect(() => {
    let cancelled = false;
    getDoc(doc(db, "users", uid, "app", "focus-habits")).then((snapshot) => {
      if (cancelled) return;
      if (snapshot.exists()) setData(snapshot.data());
    }).catch((error) => console.error("Odak ve alışkanlıklar yüklenemedi:", error))
      .finally(() => { if (!cancelled) setReady(true); });
    return () => { cancelled = true; };
  }, [uid]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(storageKey(uid), JSON.stringify(data));
    setDoc(doc(db, "users", uid, "app", "focus-habits"), data, { merge: true })
      .catch((error) => console.error("Odak ve alışkanlıklar kaydedilemedi:", error));
  }, [data, ready, uid]);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft((left) => {
        if (left <= 1) {
          setRunning(false);
          if (mode === "focus") setData((current) => ({ ...current, sessions: (current.sessions || 0) + 1 }));
          setMode((current) => current === "focus" ? "break" : "focus");
          return mode === "focus" ? 5 * 60 : 25 * 60;
        }
        return left - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, running]);

  const today = todayKey();
  const completedToday = useMemo(() => new Set(data.habits.flatMap((habit) => habit.completedDates || []).filter((date) => date === today)), [data.habits, today]);
  const toggleHabit = (id) => setData((current) => ({
    ...current,
    habits: current.habits.map((habit) => habit.id !== id ? habit : {
      ...habit,
      completedDates: (habit.completedDates || []).includes(today)
        ? habit.completedDates.filter((date) => date !== today)
        : [...(habit.completedDates || []), today],
    }),
  }));
  const addHabit = (event) => {
    event.preventDefault();
    const title = name.trim();
    if (!title) return;
    setData((current) => ({ ...current, habits: [...current.habits, { id: `${Date.now()}`, title, completedDates: [] }] }));
    setName("");
  };
  const streak = (habit) => {
    const dates = new Set(habit.completedDates || []);
    const cursor = new Date();
    if (!dates.has(today)) cursor.setDate(cursor.getDate() - 1);
    let count = 0;
    while (dates.has(todayKeyFromDate(cursor))) { count += 1; cursor.setDate(cursor.getDate() - 1); }
    return count;
  };

  return <main className="min-h-[calc(100vh-90px)] px-4 py-8 text-slate-900 md:px-8" style={{ backgroundColor: "var(--zozis-theme-main, #a3e6cd)" }}>
    <div className="mx-auto max-w-5xl">
      <header className="mb-6"><div className="flex items-center gap-2 text-sm font-black"><Timer className="h-4 w-4" /> ODAK & ALIŞKANLIKLAR</div><h1 className="mt-2 text-3xl font-black">Küçük adımlar, düzenli ilerleme</h1></header>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-3xl border-4 border-slate-900 bg-white p-6 text-center shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
          <h2 className="text-xl font-black">Pomodoro</h2><p className="mt-1 text-sm font-semibold text-slate-600">25 dakika odak · 5 dakika mola</p>
          <div className="my-7 text-6xl font-black tabular-nums">{String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:{String(secondsLeft % 60).padStart(2, "0")}</div>
          <p className="mb-4 font-bold">{mode === "focus" ? "Odak zamanı" : "Mola zamanı"} · Tamamlanan odak oturumu: {data.sessions || 0}</p>
          <div className="flex justify-center gap-3"><button type="button" onClick={() => setRunning((value) => !value)} className="theme-accent-button flex items-center gap-2 rounded-xl border-2 border-slate-900 px-5 py-2.5 font-black">{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{running ? "Duraklat" : "Başlat"}</button><button type="button" onClick={() => { setRunning(false); setSecondsLeft(duration); }} className="rounded-xl border-2 border-slate-900 bg-white p-2.5" aria-label="Sayacı sıfırla"><RotateCcw className="h-5 w-5" /></button></div>
        </section>
        <section className="rounded-3xl border-4 border-slate-900 bg-white p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
          <h2 className="text-xl font-black">Günlük alışkanlıklar</h2><p className="mt-1 text-sm font-semibold text-slate-600">Bugün yaptıklarını işaretle, serini takip et.</p>
          <form onSubmit={addHabit} className="my-4 flex gap-2"><input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} placeholder="Örn. 20 dakika kitap oku" className="min-w-0 flex-1 rounded-xl border-2 border-slate-900 px-3 py-2 text-sm font-semibold"/><button className="theme-accent-button rounded-xl border-2 border-slate-900 p-2" aria-label="Alışkanlık ekle"><Plus className="h-5 w-5"/></button></form>
          <div className="divide-y-2 divide-slate-100">{data.habits.map((habit) => { const done = (habit.completedDates || []).includes(today); return <div key={habit.id} className="flex items-center gap-3 py-3"><button type="button" onClick={() => toggleHabit(habit.id)} aria-label={done ? "Bugünkü işareti kaldır" : "Bugün tamamlandı olarak işaretle"} className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-slate-900 ${done ? "bg-emerald-300" : "bg-white"}`}>{done && <Check className="h-4 w-4"/>}</button><span className={`min-w-0 flex-1 font-bold ${done ? "text-slate-400 line-through" : ""}`}>{habit.title}</span><span className="flex items-center gap-1 text-xs font-black"><Flame className="h-4 w-4 text-orange-500"/>{streak(habit)} gün</span><button type="button" onClick={() => setData((current) => ({ ...current, habits: current.habits.filter((item) => item.id !== habit.id) }))} aria-label="Alışkanlığı sil" className="rounded-lg p-2 hover:bg-rose-100"><Trash2 className="h-4 w-4"/></button></div>; })}{data.habits.length === 0 && <p className="py-8 text-center text-sm font-semibold text-slate-500">İlk alışkanlığını ekleyerek başla.</p>}</div>
          <p className="mt-3 text-xs font-bold text-slate-500">Bugün tamamlanan: {completedToday.size}/{data.habits.length}</p>
        </section>
      </div>
    </div>
  </main>;
}

function todayKeyFromDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
