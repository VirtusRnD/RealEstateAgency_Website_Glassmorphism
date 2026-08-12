import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 👈 Yönlendirme Hook'u
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiMapPin, FiMaximize, FiHeart } from 'react-icons/fi';
import { IoBedOutline, IoWaterOutline } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';
import { useConfig } from '../hooks/useConfig';
import { featuredPropertiesConfig } from '../config';

const FeaturedListings = ({ properties = featuredPropertiesConfig }) => {
  const { t } = useTranslation();
  const { upper } = useConfig();
  const navigate = useNavigate(); // 👈 Navigate başlatıldı

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (isPaused || !properties?.length) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, properties]);

  const handleNext = () => {
    if (!properties?.length) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % properties.length);
  };

  const handlePrev = () => {
    if (!properties?.length) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + properties.length) % properties.length);
  };

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  // 👑 KARTA TIKLANINCA LISTINGS SAYFASINA YÖNLENDİRİP ID POST EDELİM
  const handleCardClick = (id) => {
    navigate('/listings', { state: { selectedId: id } });
  };

  const getVisibleProperties = () => {
    if (!properties?.length) return [];
    const visible = [];
    const count = Math.min(3, properties.length);
    for (let i = 0; i < count; i++) {
      visible.push(properties[(currentIndex + i) % properties.length]);
    }
    return visible;
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 260, damping: 28 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
      },
    },
    exit: (direction) => ({
      x: direction > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: "spring", stiffness: 260, damping: 28 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  return (
    <section className="relative z-10 w-full py-16 md:py-24 text-white overflow-hidden">
      
      {/* KATMAN 1: Arka Plan Görseli */}
      <div
        style={{
          backgroundImage: `url('/images/bg.webp')`,
        }}
        className="blur-sm absolute inset-0 w-full bg-cover bg-center pointer-events-none z-0 opacity-40"
      />

      {/* BAŞLIK & GEZİNTİ OKLARI */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-accent">
              {upper(t("featured.overline", "Ayrıcalıklı Portföy"))}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide">
            {t("featured.titleMain", "Öne Çıkan")}{" "}
            <span className="font-bold text-accent">
              {t("featured.titleHighlight", "Vitrin İlanları")}
            </span>
          </h2>
        </div>

        {/* MANUEL GEZİNTİ OKLARI */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono tracking-widest text-white/50 mr-2">
            0{currentIndex + 1} / 0{properties?.length || 0}
          </span>
          <button
            onClick={handlePrev}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-label="Önceki İlan"
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-accent hover:text-stone-950 border border-white/20 flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer shadow-lg active:scale-95"
          >
            <FiChevronLeft size={22} />
          </button>
          <button
            onClick={handleNext}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-label="Sonraki İlan"
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-accent hover:text-stone-950 border border-white/20 flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer shadow-lg active:scale-95"
          >
            <FiChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* VİTRİN SLIDER ALANI */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout" custom={direction}>
            {getVisibleProperties().map((item, index) => {
              const translatedTitle = t(item.titleKey, "Lüks Gayrimenkul");
              const translatedLocation = t(item.locationKey, "Türkiye");
              const translatedStatus = t(item.statusKey, "Satılık");

              return (
                <motion.div
                  key={`${item.id}-${currentIndex}-${index}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  onClick={() => handleCardClick(item.id)} /* 👈 TIKLANINCA LISTINGS'E GİDER VE POP-UP AÇAR */
                  className="group relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-amber-400/60 transition-colors duration-500 flex flex-col justify-between cursor-pointer"
                >
                  {/* İLAN GÖRSELİ & ETİKETLER */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={translatedTitle}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

                    {/* DURUM ETİKETİ */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border ${
                          translatedStatus === t("featured.status.sale", "Satılık")
                            ? 'bg-accent/80 text-stone-950 border-accent'
                            : 'bg-emerald-500/80 text-white border-emerald-400'
                        }`}
                      >
                        {upper(translatedStatus)}
                      </span>
                    </div>

                    {/* FAVORİ BUTONU */}
                    <button
                      onClick={(e) => toggleFavorite(item.id, e)}
                      className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-950/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:text-amber-400 transition-colors cursor-pointer"
                    >
                      <FiHeart
                        size={18}
                        className={favorites.includes(item.id) ? 'fill-accent text-accent' : ''}
                      />
                    </button>

                    {/* FİYAT */}
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <span className="text-2xl font-bold text-accent font-serif drop-shadow-md">
                        {item.price}
                      </span>
                    </div>
                  </div>

                  {/* İLAN DETAYLARI */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-white/60 text-xs mb-2">
                        <FiMapPin className="text-accent shrink-0" />
                        <span>{translatedLocation}</span>
                      </div>

                      <h3 className="font-sans text-lg font-semibold text-white group-hover:text-hover transition-colors line-clamp-1 mb-4">
                        {translatedTitle}
                      </h3>
                    </div>

                    {/* M² / ODA / BANYO */}
                    <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center text-xs text-white/80">
                      <div className="flex items-center justify-center gap-1.5 bg-white/5 py-2 rounded-xl border border-white/5">
                        <IoBedOutline className="text-accent text-base" />
                        <span>{item.beds} {t("featured.labels.bed", "Oda")}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 bg-white/5 py-2 rounded-xl border border-white/5">
                        <IoWaterOutline className="text-accent text-base" />
                        <span>{item.baths} {t("featured.labels.bath", "Banyo")}</span>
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
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;