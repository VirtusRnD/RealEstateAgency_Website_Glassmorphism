import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useTransform, useScroll } from "framer-motion";
import { FiClock, FiUser, FiArrowRight, FiSearch } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useConfig } from "../hooks/useConfig";
import { blogConfig } from "../config";

const Blog = () => {
  const { t } = useTranslation();
  const { upper } = useConfig();
  const targetRef = useRef(null);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // 👑 1. DÜZELTME: ÖNCESİNDEN KALAN BODY KİLİTLERİNİ TEMİZLE VE SAYFAYI EN ÜSTE ODAKLA
  useEffect(() => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    document.body.style.touchAction = "";

    // DOM çizimi tamamlandıktan hemen sonra en üste taşır
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 10);

    return () => clearTimeout(timer);
  }, []);

  // Paralaks Scroll Dinlenmesi
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const categories = [
    { key: "all", labelKey: "blog.categories.all" },
    { key: "investment", labelKey: "blog.categories.investment" },
    { key: "market", labelKey: "blog.categories.market" },
    { key: "lifestyle", labelKey: "blog.categories.lifestyle" },
    { key: "architecture", labelKey: "blog.categories.architecture" },
  ];

  // Filtreleme mantığı
  const filteredPosts = blogConfig.filter((post) => {
    const translatedTitle = t(post.titleKey, "").toLowerCase();
    const translatedExcerpt = t(post.excerptKey, "").toLowerCase();
    const matchesCategory =
      selectedCategory === "all" || post.categoryKey.includes(selectedCategory);
    const matchesSearch =
      translatedTitle.includes(searchQuery.toLowerCase()) ||
      translatedExcerpt.includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogConfig.find((p) => p.featured) || blogConfig[0];

  return (
    /* 👑 2. DÜZELTME: ANA DİV'DEN overflow-hidden KALDIRILDI (Scroll kilitlenmesini çözer) */
    <div
      ref={targetRef}
      className="min-h-screen bg-stone-950 text-white -mt-18 pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative"
    >
      {/* 👑 3. DÜZELTME: scale-125 KALDIRILDI, BOŞLUKSUZ KATMAN OLUŞTURULDU */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          style={{
            backgroundImage: `url('/images/bg_blog.webp')`,
            y: yBg,
          }}
          className="absolute -top-[15%] left-0 w-full h-[130%] bg-cover bg-center"
        />
      </div>

      {/* KATMAN 2: GRADIENT OVERLAY */}
      <div className="fixed inset-0 w-full h-full bg-gradient-to-b from-black/70 via-stone-950/55 to-stone-950/45 pointer-events-none z-1" />

      {/* 👑 BÖLÜM 1: BAŞLIK VE ARAMA SÜZGEÇİ */}
      <div className="max-w-5xl mx-auto text-center mb-12 relative z-10 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-accent/30 text-accent text-xs uppercase font-bold tracking-[0.25em] mb-4 backdrop-blur-md">
            <span>{upper(t("blog.overline", "Emlak Rehberi & Trendler"))}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide mb-6">
            {t("blog.titleMain", "Güncel")}{" "}
            <span className="font-bold text-accent">
              {t("blog.titleHighlight", "Blog & Haberler")}
            </span>
          </h1>

          <p className="text-white/80 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            {t(
              "blog.description",
              "Lüks gayrimenkul piyasası, mimari trendler ve doğru yatırım stratejilerine dair uzman görüşleri."
            )}
          </p>

          {/* Arama Input Alanı (Cam Morfizmi) */}
          <div className="max-w-md mx-auto relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("blog.searchPlaceholder", "Makale veya konu ara...")}
              className="w-full bg-black/30 backdrop-blur-xl border border-white/20 rounded-full px-5 py-3 pl-12 text-sm text-white placeholder-white/50 focus:outline-none focus:border-accent transition-all shadow-lg"
            />
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-accent text-lg" />
          </div>
        </motion.div>
      </div>

      {/* 👑 BÖLÜM 2: KATEGORİ SEÇİM FİLTRELERİ */}
      <div className="max-w-7xl mx-auto mb-12 relative z-10 flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer backdrop-blur-md ${
              selectedCategory === cat.key
                ? "bg-accent text-stone-950 border border-accent shadow-lg shadow-amber-500/20"
                : "bg-black/30 text-white/70 hover:text-white hover:bg-black/50 border border-white/10"
            }`}
          >
            {upper(t(cat.labelKey))}
          </button>
        ))}
      </div>

      {/* 👑 BÖLÜM 3: ÖNE ÇIKAN MAKALE (FEATURED POST) */}
      <AnimatePresence>
        {selectedCategory === "all" && !searchQuery && featuredPost && (
          /* 👑 4. DÜZELTME: height: 0 ANIMASYONU YERİNE FADE ANIMASYONU (DOM boyunu bozmaz) */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="max-w-7xl mx-auto mb-16 relative z-10"
          >
            <div className="group relative bg-black/20 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] grid grid-cols-1 lg:grid-cols-12 cursor-pointer hover:border-accent/60 transition-colors">
              <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={t(featuredPost.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-60" />
              </div>

              <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-accent font-bold uppercase tracking-wider mb-4">
                    <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
                      {t(featuredPost.categoryKey)}
                    </span>
                    <span>• {t("blog.featured", "Featured")}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white group-hover:text-accent transition-colors mb-4 line-clamp-2">
                    {t(featuredPost.titleKey)}
                  </h2>

                  <p className="text-white/70 text-sm leading-relaxed mb-6 line-clamp-3">
                    {t(featuredPost.excerptKey)}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/10 text-xs text-white/60">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <FiUser className="text-accent" /> {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiClock className="text-accent" /> {featuredPost.readTime}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-stone-950 transition-all">
                    <FiArrowRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 👑 BÖLÜM 4: BLOG MAKALE KARTLARI IZGARASI */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-black/20 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-accent/60 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                {/* Görsel Katmanı */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={t(post.titleKey)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-950/60 backdrop-blur-md border border-white/20 text-accent">
                      {t(post.categoryKey)}
                    </span>
                  </div>
                </div>

                {/* İçerik Katmanı */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-white/50 text-xs mb-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <FiClock className="text-accent" /> {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-sans text-lg font-semibold text-white group-hover:text-accent transition-colors line-clamp-2 mb-3">
                      {t(post.titleKey)}
                    </h3>

                    <p className="text-white/70 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-6">
                      {t(post.excerptKey)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                    <span className="flex items-center gap-1">
                      <FiUser className="text-accent" /> {post.author}
                    </span>

                    <span className="text-accent font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      {t("blog.readMore", "Devamını Oku")} <FiArrowRight />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Blog;