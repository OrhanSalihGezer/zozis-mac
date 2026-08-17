import { useState, useEffect } from "react";
import {
  FaPlus,
  FaPencilAlt,
  FaTrash,
  FaSearch,
  FaThumbtack,
  FaFolder,
  FaStar,
  FaArchive,
  FaUndo,
  FaTimes,
  FaLock,
  FaCheck,
  FaBold,
  FaItalic,
  FaListUl,
  FaListOl,
  FaHeading,
  FaCalendarAlt,
} from "react-icons/fa";

// YEREL SAAT DİLİMİNE GÖRE YYYY-MM-DD
const getLocalDateStr = (d = new Date()) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getDayIndex = (d = new Date()) => {
  const day = d.getDay();
  return day === 0 ? 7 : day;
};

const DAYS_OF_WEEK = [
  { id: "mon", index: 1, name: "PAZARTESİ", short: "Pzt" },
  { id: "tue", index: 2, name: "SALI", short: "Sal" },
  { id: "wed", index: 3, name: "ÇARŞAMBA", short: "Çar" },
  { id: "thu", index: 4, name: "PERŞEMBE", short: "Per" },
  { id: "fri", index: 5, name: "CUMA", short: "Cum" },
  { id: "sat", index: 6, name: "CUMARTESİ", short: "Cmt" },
  { id: "sun", index: 7, name: "PAZAR", short: "Paz" },
];

const initialNotes = [
  {
    id: "1",
    title: "Günün Notu 🚀",
    content:
      "Bugünün Planı\n- Notlarını hızlıca oluştur.\n- Görevleri takip et.",
    category: "Ders",
    tags: ["#günlük", "#plan"],
    isPinned: true,
    isFavorite: true,
    isArchived: false,
    isDeleted: false,
    dayId: DAYS_OF_WEEK[getDayIndex() - 1].id,
    date: getLocalDateStr(),
  },
];

const NotesApp = () => {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("zozis_rich_notes");
      return saved ? JSON.parse(saved) : initialNotes;
    } catch {
      return initialNotes;
    }
  });

  const [activeTab, setActiveTab] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [selectedDay, setSelectedDay] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [activeNote, setActiveNote] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Özel Tarih Seçici State'i
  const [customDate, setCustomDate] = useState(getLocalDateStr());

  // Form State'leri
  const [titleInput, setTitleInput] = useState("");
  const [contentInput, setContentInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("Genel");
  const [dayInput, setDayInput] = useState("mon");
  const [dateInput, setDateInput] = useState(getLocalDateStr());
  const [tagsInput, setTagsInput] = useState("");

  const currentDayIndex = getDayIndex();

  useEffect(() => {
    try {
      localStorage.setItem("zozis_rich_notes", JSON.stringify(notes));
    } catch (e) {
      console.error("Localstorage kaydetme hatası:", e);
    }
  }, [notes]);

  const categories = ["Tümü", "Genel", "İş", "Kişisel", "Ders"];

  const handleDayClick = (day) => {
    if (day.index > currentDayIndex) {
      alert(`${day.name} günü henüz gelmedi! Kilitli günlere not eklenemez.`);
      return;
    }
    setSelectedDay(selectedDay === day.id ? null : day.id);
  };

  // TARİHE GÖRE NOT EKLEME FONKSİYONU
  const handleCreateNoteByDate = (targetDateStr = customDate) => {
    const selectedObj = new Date(targetDateStr);
    const todayObj = new Date(getLocalDateStr());

    if (selectedObj > todayObj) {
      alert("Gelecek bir tarihe not eklenemez!");
      return;
    }

    const dayIdx = getDayIndex(selectedObj);
    const dayObj =
      DAYS_OF_WEEK.find((d) => d.index === dayIdx) || DAYS_OF_WEEK[0];

    const newNote = {
      id: Date.now().toString(),
      title: `${targetDateStr} Tarihli Not`,
      content: "",
      category: "Genel",
      tags: [],
      isPinned: false,
      isFavorite: false,
      isArchived: false,
      isDeleted: false,
      dayId: dayObj.id,
      date: targetDateStr,
    };

    setNotes((prev) => [newNote, ...prev]);

    setTitleInput(newNote.title);
    setContentInput(newNote.content);
    setCategoryInput(newNote.category);
    setDayInput(newNote.dayId);
    setDateInput(newNote.date);
    setTagsInput("");
    setActiveNote(newNote);
    setIsEditing(true);
  };

  const handleOpenNote = (note) => {
    setActiveNote(note);
    setTitleInput(note.title || "");
    setContentInput(note.content || "");
    setCategoryInput(note.category || "Genel");
    setDayInput(note.dayId || "mon");
    setDateInput(note.date || getLocalDateStr());
    setTagsInput((note.tags || []).join(", "));
    setIsEditing(false);
  };

  const handleSaveNote = () => {
    if (!activeNote) return;

    const formattedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => (t.startsWith("#") ? t : `#${t}`));

    const updatedNote = {
      ...activeNote,
      title: titleInput || "Başlıksız Not",
      content: contentInput,
      category: categoryInput,
      dayId: dayInput,
      date: dateInput,
      tags: formattedTags,
    };

    setNotes((prev) =>
      prev.map((n) => (n.id === activeNote.id ? updatedNote : n)),
    );
    setActiveNote(updatedNote);
    setIsEditing(false);
  };

  const applyTextFormat = (prefix, suffix = "") => {
    const textarea = document.getElementById("note-textarea");
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = contentInput.substring(start, end);
    const replacement = `${prefix}${selectedText}${suffix}`;

    const newContent =
      contentInput.substring(0, start) +
      replacement +
      contentInput.substring(end);
    setContentInput(newContent);
  };

  const handleMoveToTrash = (id, e) => {
    e?.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isDeleted: true } : n)),
    );
    if (activeNote?.id === id) setActiveNote(null);
  };

  const handleRestore = (id, e) => {
    e?.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isDeleted: false } : n)),
    );
  };

  const handlePermanentDelete = (id, e) => {
    e?.stopPropagation();
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (activeNote?.id === id) setActiveNote(null);
  };

  const handleTogglePin = (id, e) => {
    e?.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n)),
    );
  };

  const handleToggleFavorite = (id, e) => {
    e?.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isFavorite: !n.isFavorite } : n)),
    );
  };

  const handleToggleArchive = (id, e) => {
    e?.stopPropagation();
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isArchived: !n.isArchived } : n)),
    );
  };

  const filteredNotes = notes.filter((note) => {
    if (activeTab === "trash") return note.isDeleted;
    if (note.isDeleted) return false;

    if (activeTab === "favorites" && !note.isFavorite) return false;
    if (activeTab === "archive" && !note.isArchived) return false;
    if (activeTab === "all" && note.isArchived) return false;

    if (selectedCategory !== "Tümü" && note.category !== selectedCategory)
      return false;
    if (selectedDay && note.dayId !== selectedDay) return false;

    const query = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query) ||
      note.tags?.some((t) => t.toLowerCase().includes(query))
    );
  });

  const pinnedNotes = filteredNotes.filter((n) => n.isPinned);
  const unpinnedNotes = filteredNotes.filter((n) => !n.isPinned);

  const renderNoteCard = (note) => {
    const dayObj = DAYS_OF_WEEK.find((d) => d.id === note.dayId);

    return (
      <div
        key={note.id}
        onClick={() => handleOpenNote(note)}
        className="bg-white p-3.5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] cursor-pointer hover:-translate-y-0.5 transition-all relative flex flex-col justify-between"
      >
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h4 className="font-black text-xs line-clamp-1">{note.title}</h4>
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => handleTogglePin(note.id, e)}
                className={`text-xs ${note.isPinned ? "text-amber-500" : "text-slate-300"}`}
              >
                <FaThumbtack />
              </button>
              <button
                onClick={(e) => handleToggleFavorite(note.id, e)}
                className={`text-xs ${note.isFavorite ? "text-amber-500" : "text-slate-300"}`}
              >
                <FaStar />
              </button>
            </div>
          </div>

          <p className="text-[11px] font-medium text-slate-600 line-clamp-2 mb-3">
            {note.content || "İçerik yok..."}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[10px] font-bold">
          <div className="flex items-center gap-1">
            <span className="bg-[#a3e6cd] text-slate-900 px-2 py-0.5 rounded border border-slate-900">
              {note.category}
            </span>
            <span className="bg-amber-200 text-slate-900 px-1.5 py-0.5 rounded border border-slate-900">
              {dayObj?.short || "Gün"}
            </span>
            <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-900 font-mono">
              {note.date}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => handleToggleArchive(note.id, e)}
              className="text-slate-500 hover:text-slate-900"
            >
              <FaArchive />
            </button>

            {note.isDeleted ? (
              <>
                <button
                  onClick={(e) => handleRestore(note.id, e)}
                  className="text-emerald-700"
                >
                  <FaUndo />
                </button>
                <button
                  onClick={(e) => handlePermanentDelete(note.id, e)}
                  className="text-red-600"
                >
                  <FaTimes />
                </button>
              </>
            ) : (
              <button
                onClick={(e) => handleMoveToTrash(note.id, e)}
                className="text-slate-400 hover:text-red-600"
              >
                <FaTrash />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#a3e6cd] text-slate-900 font-sans p-4 md:p-8 flex flex-col items-center">
      {/* HAFTALIK NOT YOLU */}
      <div className="w-full max-w-6xl mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 mb-2">
          Haftalık Not Yolu
        </h1>
        <p className="text-xs md:text-sm font-extrabold text-slate-800 mb-8">
          Günü gelen aşamalar açılır. Geçmiş günleri inceleyebilir, bugünün
          görevlerini yapabilirsin!
        </p>

        <div className="relative flex items-center justify-between max-w-4xl mx-auto px-4">
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-2.5 bg-slate-900 z-0 rounded-full"></div>
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-[#26cc94] z-0"></div>

          {DAYS_OF_WEEK.map((day) => {
            const dayNotes = notes.filter(
              (n) => !n.isDeleted && n.dayId === day.id,
            );
            const hasNotes = dayNotes.length > 0;
            const isSelected = selectedDay === day.id;

            const isToday = day.index === currentDayIndex;
            const isPast = day.index < currentDayIndex;
            const isFuture = day.index > currentDayIndex;

            return (
              <div
                key={day.id}
                onClick={() => handleDayClick(day)}
                className={`relative z-10 flex flex-col items-center transition-all ${
                  isFuture
                    ? "opacity-60 cursor-not-allowed"
                    : "cursor-pointer group"
                }`}
              >
                <div
                  className={`mb-3 px-2.5 py-1 rounded-xl border-2 border-slate-900 text-[10px] md:text-[11px] font-black transition-all ${
                    isFuture
                      ? "bg-slate-200 text-slate-500"
                      : isToday
                        ? "bg-amber-300 text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                        : "bg-[#26cc94] text-slate-900"
                  }`}
                >
                  {isFuture
                    ? "Kilitli"
                    : hasNotes
                      ? `${dayNotes.length} Not`
                      : "Boş Not"}
                </div>

                <div
                  className={`w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-slate-900 flex items-center justify-center transition-transform shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] ${
                    isFuture
                      ? "bg-slate-300"
                      : isToday
                        ? "bg-amber-300 ring-4 ring-slate-900 scale-105"
                        : "bg-[#26cc94]"
                  }`}
                >
                  {isFuture && (
                    <FaLock className="text-slate-600 text-base md:text-xl" />
                  )}
                  {isToday && (
                    <FaStar className="text-amber-500 text-xl md:text-2xl drop-shadow-[1px_1px_0px_rgba(15,23,42,1)] animate-bounce" />
                  )}
                  {isPast && (
                    <FaCheck className="text-slate-900 text-lg md:text-2xl" />
                  )}
                </div>

                <span
                  className={`mt-2 text-[10px] md:text-xs font-black tracking-wider ${
                    isSelected
                      ? "text-slate-900 underline underline-offset-4"
                      : "text-slate-900"
                  }`}
                >
                  {day.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* UYGULAMA PANELİ */}
      <div className="w-full max-w-6xl bg-[#c1f0df] border-4 border-slate-900 rounded-3xl shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* SOL PANEL */}
        <div className="w-full md:w-72 border-b-4 md:border-b-0 md:border-r-4 border-slate-900 bg-[#a3e6cd] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-black text-xl mb-6">
              <FaFolder className="text-emerald-800" /> ZOZIS NOTES
            </div>

            <button
              onClick={() => handleCreateNoteByDate(getLocalDateStr())}
              className="w-full bg-[#26cc94] hover:bg-[#1eb883] font-black text-sm py-3 px-4 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center gap-2 mb-4"
            >
              <FaPlus /> Bugün İçin Not Ekle
            </button>

            {/* TARİHE GÖRE NOT EKLEME MODÜLÜ */}
            <div className="bg-white p-3 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] mb-6">
              <label className="text-[10px] font-black text-slate-800 block mb-1.5 flex items-center gap-1">
                <FaCalendarAlt className="text-emerald-700" /> SEÇİLİ TARİHE NOT
                EKLE
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  max={getLocalDateStr()}
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="w-full bg-slate-100 border border-slate-900 rounded-lg text-xs font-bold p-1.5 focus:outline-none"
                />
                <button
                  onClick={() => handleCreateNoteByDate(customDate)}
                  className="bg-amber-300 hover:bg-amber-400 p-2 rounded-lg border border-slate-900 font-black text-xs"
                >
                  Ekle
                </button>
              </div>
            </div>

            <div className="space-y-1.5 mb-6">
              <span className="text-[10px] font-black text-slate-700 tracking-wider block mb-1">
                GÖRÜNÜMLER
              </span>
              <button
                onClick={() => {
                  setActiveTab("all");
                  setSelectedDay(null);
                }}
                className={`w-full text-left font-extrabold text-xs p-2.5 rounded-xl border-2 border-slate-900 flex items-center gap-2 ${
                  activeTab === "all" && !selectedDay
                    ? "bg-[#26cc94] shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    : "bg-white"
                }`}
              >
                📋 Tüm Notlar
              </button>
              <button
                onClick={() => setActiveTab("favorites")}
                className={`w-full text-left font-extrabold text-xs p-2.5 rounded-xl border-2 border-slate-900 flex items-center gap-2 ${
                  activeTab === "favorites"
                    ? "bg-amber-300 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    : "bg-white"
                }`}
              >
                <FaStar className="text-amber-600" /> Favoriler
              </button>
              <button
                onClick={() => setActiveTab("archive")}
                className={`w-full text-left font-extrabold text-xs p-2.5 rounded-xl border-2 border-slate-900 flex items-center gap-2 ${
                  activeTab === "archive"
                    ? "bg-[#8ce0c0] shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    : "bg-white"
                }`}
              >
                <FaArchive /> Arşiv
              </button>
              <button
                onClick={() => setActiveTab("trash")}
                className={`w-full text-left font-extrabold text-xs p-2.5 rounded-xl border-2 border-slate-900 flex items-center gap-2 ${
                  activeTab === "trash"
                    ? "bg-red-300 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    : "bg-white"
                }`}
              >
                <FaTrash /> Çöp Kutusu
              </button>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-black text-slate-700 tracking-wider block mb-1">
                KLASÖRLER
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left font-bold text-xs px-3 py-2 rounded-lg border border-slate-900 flex items-center justify-between ${
                    selectedCategory === cat
                      ? "bg-slate-900 text-[#26cc94]"
                      : "bg-white text-slate-800"
                  }`}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ORTA PANEL */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="mb-6 flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="w-full flex items-center bg-white border-2 border-slate-900 rounded-xl px-3 py-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <FaSearch className="text-slate-400 mr-2 text-sm" />
              <input
                type="text"
                placeholder="Notlarda veya etiketlerde ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
              />
            </div>

            {selectedDay && (
              <button
                onClick={() => setSelectedDay(null)}
                className="whitespace-nowrap bg-amber-300 hover:bg-amber-400 text-xs font-black px-3 py-2 rounded-xl border-2 border-slate-900 flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
              >
                <FaTimes /> Gün Filtresini Kaldır
              </button>
            )}
          </div>

          {pinnedNotes.length > 0 && (
            <div className="mb-6">
              <span className="text-xs font-black text-slate-800 tracking-wider block mb-2 flex items-center gap-1">
                <FaThumbtack className="text-amber-600" /> SABİTLENMİŞ NOTLAR
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pinnedNotes.map((note) => renderNoteCard(note))}
              </div>
            </div>
          )}

          <div>
            <span className="text-xs font-black text-slate-800 tracking-wider block mb-2">
              NOTLAR ({unpinnedNotes.length})
            </span>
            {unpinnedNotes.length === 0 && pinnedNotes.length === 0 ? (
              <div className="p-8 text-center bg-white/60 border-2 border-dashed border-slate-900 rounded-2xl font-bold text-xs text-slate-700">
                Gösterilecek not bulunamadı.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {unpinnedNotes.map((note) => renderNoteCard(note))}
              </div>
            )}
          </div>
        </div>

        {/* MODAL & DÜZENLEYİCİ PANELİ */}
        {activeNote && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#c1f0df] border-4 border-slate-900 rounded-2xl w-full max-w-3xl p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setActiveNote(null)}
                className="absolute top-4 right-4 p-2 bg-[#a3e6cd] hover:bg-[#8ce0c0] border-2 border-slate-900 rounded-xl text-slate-900 font-bold"
              >
                <FaTimes />
              </button>

              <div className="flex items-center justify-between mb-4 pr-10">
                <div className="flex gap-2">
                  <span className="text-xs font-black bg-slate-900 text-[#26cc94] px-3 py-1 rounded-lg">
                    {categoryInput}
                  </span>
                  <span className="text-xs font-black bg-amber-300 text-slate-900 px-3 py-1 rounded-lg border border-slate-900">
                    {DAYS_OF_WEEK.find((d) => d.id === dayInput)?.name || "GÜN"}
                  </span>
                  <span className="text-xs font-mono font-bold bg-white text-slate-900 px-2 py-1 rounded-lg border border-slate-900">
                    {dateInput}
                  </span>
                </div>

                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-1.5 text-xs font-black bg-amber-300 hover:bg-amber-400 text-slate-900 px-3 py-1 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                >
                  <FaPencilAlt /> {isEditing ? "Görüntüle" : "Düzenle"}
                </button>
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder="Not Başlığı..."
                    className="w-full bg-white border-2 border-slate-900 rounded-xl p-2.5 font-black text-slate-900 text-sm focus:outline-none shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                  />

                  <div className="bg-white border-2 border-slate-900 rounded-xl overflow-hidden shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] p-2">
                    <div className="flex items-center gap-1.5 border-b-2 border-slate-200 pb-2 mb-2">
                      <button
                        type="button"
                        onClick={() => applyTextFormat("**", "**")}
                        className="p-1.5 hover:bg-slate-100 rounded border border-slate-900 font-black text-xs flex items-center gap-1"
                      >
                        <FaBold /> Kalın
                      </button>
                      <button
                        type="button"
                        onClick={() => applyTextFormat("*", "*")}
                        className="p-1.5 hover:bg-slate-100 rounded border border-slate-900 font-black text-xs flex items-center gap-1"
                      >
                        <FaItalic /> İtalik
                      </button>
                      <button
                        type="button"
                        onClick={() => applyTextFormat("# ")}
                        className="p-1.5 hover:bg-slate-100 rounded border border-slate-900 font-black text-xs flex items-center gap-1"
                      >
                        <FaHeading /> Başlık
                      </button>
                      <button
                        type="button"
                        onClick={() => applyTextFormat("- ")}
                        className="p-1.5 hover:bg-slate-100 rounded border border-slate-900 font-black text-xs flex items-center gap-1"
                      >
                        <FaListUl /> Liste
                      </button>
                      <button
                        type="button"
                        onClick={() => applyTextFormat("1. ")}
                        className="p-1.5 hover:bg-slate-100 rounded border border-slate-900 font-black text-xs flex items-center gap-1"
                      >
                        <FaListOl /> Numaralı
                      </button>
                    </div>

                    <textarea
                      id="note-textarea"
                      rows={10}
                      value={contentInput}
                      onChange={(e) => setContentInput(e.target.value)}
                      placeholder="Not içeriğinizi buraya yazın..."
                      className="w-full p-2 text-xs font-semibold focus:outline-none resize-y text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <div>
                      <label className="block text-[10px] font-black mb-1">
                        KLASÖR
                      </label>
                      <select
                        value={categoryInput}
                        onChange={(e) => setCategoryInput(e.target.value)}
                        className="w-full bg-white border-2 border-slate-900 rounded-xl p-2 text-xs font-bold"
                      >
                        {categories
                          .filter((c) => c !== "Tümü")
                          .map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black mb-1">
                        HAFTANIN GÜNÜ
                      </label>
                      <select
                        value={dayInput}
                        onChange={(e) => setDayInput(e.target.value)}
                        className="w-full bg-white border-2 border-slate-900 rounded-xl p-2 text-xs font-bold"
                      >
                        {DAYS_OF_WEEK.filter(
                          (d) => d.index <= currentDayIndex,
                        ).map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black mb-1">
                        TARİH
                      </label>
                      <input
                        type="date"
                        max={getLocalDateStr()}
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                        className="w-full bg-white border-2 border-slate-900 rounded-xl p-1.5 text-xs font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black mb-1">
                        ETİKETLER
                      </label>
                      <input
                        type="text"
                        value={tagsInput}
                        onChange={(e) => setTagsInput(e.target.value)}
                        placeholder="#ders, #proje"
                        className="w-full bg-white border-2 border-slate-900 rounded-xl p-2 text-xs font-bold"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveNote}
                    className="w-full bg-[#26cc94] hover:bg-[#1eb883] text-slate-900 font-black py-2.5 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                  >
                    Değişiklikleri Kaydet
                  </button>
                </div>
              ) : (
                <div>
                  <h2 className="text-2xl font-black mb-2">
                    {activeNote.title}
                  </h2>
                  <div className="bg-white p-4 rounded-xl border-2 border-slate-900 text-xs font-semibold whitespace-pre-wrap min-h-[150px] mb-4">
                    {activeNote.content || "İçerik boş."}
                  </div>

                  {activeNote.tags && activeNote.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {activeNote.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-[#26cc94] text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded border border-slate-900"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesApp;
