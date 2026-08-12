import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useTransform, useScroll } from "framer-motion";
import { FiGrid, FiList, FiMapPin, FiMaximize, FiHeart, FiX, FiCheck, FiPhoneCall } from "react-icons/fi";
import { IoBedOutline, IoWaterOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { useConfig } from "../hooks/useConfig";
import Searchbar from "../components/Searchbar";
import { featuredPropertiesConfig, propertiesConfig } from "../config";

const Listings = () => {
  const { t } = useTranslation();
  const { upper } = useConfig();
  const location = useLocation();
  const navigate = useNavigate();

  const initialSearchState = location.state || {};
  const [searchParams, setSearchParams] = useState(initialSearchState);
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState([]);
  const [sortBy, setSortBy] = useState("newest");

  // 👑 SEÇİLİ İLAN POP-UP (MODAL) STATE'İ
  const [selectedProperty, setSelectedProperty] = useState(null);

  const handleSearch = (searchData) => {
    setSearchParams(searchData);
  };

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const allPropertiesConfig = [...featuredPropertiesConfig, ...propertiesConfig];

  useEffect(() => {
    if (location.state?.selectedId) {
      const targetItem = allPropertiesConfig.find(
        (item) => item.id === location.state.selectedId
      );
      if (targetItem) {
        setSelectedProperty(targetItem);
      }
    }
  }, [location.state]);

  // POP-UP AÇILDIĞINDA SCROLL KİLİTLENMESİ
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (selectedProperty) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
      body.style.touchAction = "none";
    } else {
      html.style.overflow = "";
      body.style.overflow = "";
      body.style.touchAction = "";
    }

    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
      body.style.touchAction = "";
    };
  }, [selectedProperty]);

  // ESC TUŞU İLE POP-UP KAPATMA
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProperty(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // PARALLAX İÇİN SCROLL DİNLENMESİ
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <div 
      ref={targetRef}
      className="min-h-screen bg-stone-950 text-white pt-28 -mt-18 pb-20 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden"
    >
      {/* KATMAN 1: PARALLAX ARKA PLAN GÖRSELİ */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        style={{
          backgroundImage: `url('/images/bg_listings.webp')`,
          y: yBg,
        }}
        className="absolute top-0 left-0 w-full h-[120%] bg-cover bg-center pointer-events-none z-0"
      />

      {/* KATMAN 2: GRADIENT OVERLAY */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/30 via-stone-950/20 to-stone-950/30 pointer-events-none z-1" />

      {/* 👑 1. ARAMA BAR KAPSAYICISI */}
      <div className="w-full max-w-5xl mx-auto mb-10 relative z-30 flex justify-center">
        <motion.div
          layoutId="searchbar-container"
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
            mass: 0.8
          }}
          className="w-full transform-gpu"
        >
          <Searchbar onSearch={handleSearch} />
        </motion.div>
      </div>

      {/* 👑 2. MOBİL TAŞMASI DÜZELTİLMİŞ FİLTRE VE SIRALAMA BARI */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4, ease: "easeOut" }}
        className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 relative z-20"
      >
        {/* İLAN SAYISI (MOBİLDE ÜSTTE ORTALANIR) */}
        <div className="flex items-center justify-center gap-2 text-sm text-white w-full md:w-auto">
          <span className="font-bold text-accent">{allPropertiesConfig.length}</span>
          <span>{t("listings.resultsFound", "İlan Bulundu")}</span>
        </div>

        {/* SIRALAMA VE GÖRÜNÜM BUTONLARI (MOBİLDE SIĞACAK ŞEKİLDE DÜZENLENDİ) */}
        <div className="flex items-center gap-2 sm:gap-4 w-full md:w-auto justify-between md:justify-end flex-wrap sm:flex-nowrap">
          {/* SIRALAMA DROP DOWN */}
          <div className="flex items-center gap-2 text-xs flex-1 sm:flex-initial min-w-0">
            <span className="text-white shrink-0">{t("listings.sort", "Sırala:")}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto bg-stone-900 text-white border border-white/20 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-accent cursor-pointer truncate text-xs"
            >
              <option value="newest">{t("listings.sortNewest", "En Yeniler")}</option>
              <option value="price-asc">{t("listings.sortPriceAsc", "Fiyat (Önce Düşük)")}</option>
              <option value="price-desc">{t("listings.sortPriceDesc", "Fiyat (Önce Yüksek)")}</option>
            </select>
          </div>

          {/* GRID / LIST BUTONLARI */}
          <div className="flex items-center gap-1 bg-stone-900/80 p-1 rounded-lg border border-white/10 shrink-0">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 sm:p-2 rounded-md transition-colors ${
                viewMode === "grid" ? "bg-accent text-stone-950" : "text-white/60 hover:text-white"
              }`}
            >
              <FiGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 sm:p-2 rounded-md transition-colors ${
                viewMode === "list" ? "bg-accent text-stone-950" : "text-white/60 hover:text-white"
              }`}
            >
              <FiList size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* 👑 3. İLANLAR LİSTESİ GRID / LIST */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4, ease: "easeOut" }}
        className="max-w-7xl mx-auto relative z-20"
      >
        <motion.div
          layout
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              : "flex flex-col gap-6"
          }
        >
          <AnimatePresence>
            {allPropertiesConfig.map((item, index) => {
              const translatedTitle = t(item.titleKey, "Lüks Gayrimenkul");
              const translatedLocation = t(item.locationKey, "Türkiye");
              const translatedStatus = t(item.statusKey, "Satılık");

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedProperty(item)}
                  className={`group relative bg-black/30 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-accent/60 transition-all duration-300 flex cursor-pointer ${
                    viewMode === "grid"
                      ? "flex-col justify-between"
                      : "flex-col md:flex-row md:h-72 items-stretch"
                  }`}
                >
                  {/* 📸 Görsel Alanı */}
                  <div
                    className={`relative overflow-hidden shrink-0 ${
                      viewMode === "grid"
                        ? "h-64 sm:h-72 w-full"
                        : "h-64 md:h-full md:w-2/5 lg:w-1/3"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={translatedTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border ${
                          translatedStatus === t("featured.status.sale", "Satılık")
                            ? "bg-accent/80 text-stone-950 border-accent"
                            : "bg-emerald-500/80 text-white border-emerald-400"
                        }`}
                      >
                        {upper(translatedStatus)}
                      </span>
                    </div>

                    <button
                      onClick={(e) => toggleFavorite(item.id, e)}
                      className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-950/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:text-accent transition-colors cursor-pointer"
                    >
                      <FiHeart
                        size={18}
                        className={favorites.includes(item.id) ? "fill-accent text-accent" : ""}
                      />
                    </button>

                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <span className="text-2xl font-bold text-accent font-serif drop-shadow-md">
                        {item.price}
                      </span>
                    </div>
                  </div>

                  {/* 📝 İçerik Alanı */}
                  <div className="p-6 flex-1 flex flex-col justify-between overflow-hidden">
                    <div>
                      <div className="flex items-center gap-1.5 text-white/60 text-xs mb-2">
                        <FiMapPin className="text-accent shrink-0" />
                        <span>{translatedLocation}</span>
                      </div>

                      <h3 className="font-sans text-lg font-semibold text-white group-hover:text-accent transition-colors line-clamp-2 mb-4">
                        {translatedTitle}
                      </h3>
                    </div>

                    <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-xs text-white/80">
                      <div className="flex items-center justify-center gap-1.5 bg-white/5 py-2 rounded-xl border border-white/5">
                        <IoBedOutline className="text-accent text-base" />
                        <span>
                          {item.beds} {t("featured.labels.bed", "Oda")}
                        </span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 bg-white/5 py-2 rounded-xl border border-white/5">
                        <IoWaterOutline className="text-accent text-base" />
                        <span>
                          {item.baths} {t("featured.labels.bath", "Banyo")}
                        </span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 bg-white/5 py-2 rounded-xl border border-white/5">
                        <FiMaximize className="text-accent text-base" />
                        <span>{item.area}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* 👑 4. DETAY İLAN POP-UP (MODAL) */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
            
            {/* KARARTMA BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProperty(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-0"
            />

            {/* MODAL CAM KART İÇERİĞİ */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative z-10 w-full max-w-3xl bg-stone-900/95 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl my-auto h-[80vh] max-h-[700px] flex flex-col"
            >
              {/* X KAPATMA BUTONU */}
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-stone-950/60 border border-white/20 hover:bg-accent hover:text-stone-950 text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer shadow-xl"
              >
                <FiX size={20} />
              </button>

              {/* ÜST GÖRSEL BÖLÜMÜ */}
              <div className="relative h-52 sm:h-64 w-full shrink-0">
                <img
                  src={selectedProperty.image}
                  alt={t(selectedProperty.titleKey)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent" />

                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-accent text-stone-950 shadow-lg">
                    {upper(t(selectedProperty.statusKey, "Satılık"))}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-1">
                  <div>
                    <div className="flex items-center gap-1.5 text-white/70 text-xs mb-0.5">
                      <FiMapPin className="text-accent shrink-0" />
                      <span>{t(selectedProperty.locationKey)}</span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                      {t(selectedProperty.titleKey)}
                    </h2>
                  </div>
                  <span className="text-2xl sm:text-3xl font-bold text-accent font-serif drop-shadow-md">
                    {selectedProperty.price}
                  </span>
                </div>
              </div>

              {/* BİLGİ DOKÜMAN BÖLÜMÜ */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 overscroll-contain">
                {/* ODA / BANYO / M² ÖZETİ */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex flex-col items-center justify-center">
                    <IoBedOutline className="text-accent text-xl mb-0.5" />
                    <span className="text-[10px] text-white/60 uppercase tracking-wider">{t("featured.labels.bed", "Oda")}</span>
                    <span className="text-xs font-bold text-white mt-0.5">{selectedProperty.beds}</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex flex-col items-center justify-center">
                    <IoWaterOutline className="text-accent text-xl mb-0.5" />
                    <span className="text-[10px] text-white/60 uppercase tracking-wider">{t("featured.labels.bath", "Banyo")}</span>
                    <span className="text-xs font-bold text-white mt-0.5">{selectedProperty.baths}</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex flex-col items-center justify-center">
                    <FiMaximize className="text-accent text-xl mb-0.5" />
                    <span className="text-[10px] text-white/60 uppercase tracking-wider">Metrekare</span>
                    <span className="text-xs font-bold text-white mt-0.5">{selectedProperty.area}</span>
                  </div>
                </div>

                {/* İLAN AÇIKLAMASI */}
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1.5 border-b border-white/10 pb-1">
                    {t("modal.descriptionTitle", "İlan Açıklaması")}
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                    {t("modal.descriptionText")}
                  </p>
                </div>

                {/* ÖNE ÇIKAN ÖZELLİKLER */}
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2 border-b border-white/10 pb-1">
                    {t("modal.featuresTitle", "Öne Çıkan Özellikler")}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-white/80">
                    <div className="flex items-center gap-1.5 bg-white/5 p-2 rounded-xl border border-white/5">
                      <FiCheck className="text-accent shrink-0" />
                      <span className="text-[11px]">{t("modal.smartHome", "Akıllı Ev Sistemi")}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 p-2 rounded-xl border border-white/5">
                      <FiCheck className="text-accent shrink-0" />
                      <span className="text-[11px]">{t("modal.parking", "Kapalı Otopark")}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 p-2 rounded-xl border border-white/5">
                      <FiCheck className="text-accent shrink-0" />
                      <span className="text-[11px]">{t("modal.pool", "Yüzme Havuzu")}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 p-2 rounded-xl border border-white/5">
                      <FiCheck className="text-accent shrink-0" />
                      <span className="text-[11px]">{t("modal.security", "24/7 Güvenlik")}</span>
                    </div>
                  </div>
                </div>

                {/* DANIŞMANA ULAŞ BUTONU */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSelectedProperty(null);
                      navigate("/contact");
                    }}
                    className="w-full bg-accent hover:bg-hover text-stone-950 font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-wider text-xs cursor-pointer shadow-lg shadow-amber-500/20"
                  >
                    <FiPhoneCall size={16} />
                    <span>{t("modal.contactAgent", "Danışman İle İletişime Geç")}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Listings;