import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiAward, FiShield, FiKey, FiCheckCircle } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useConfig } from "../hooks/useConfig";
import { aboutConfig } from "../config";

const About = () => {
  const { t } = useTranslation();
  const { upper } = useConfig();
  const targetRef = useRef(null);

  // Paralaks Scroll Dinlenmesi
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const getFeatureIcon = (iconName) => {
    switch (iconName) {
      case "key":
        return <FiKey className="text-accent text-2xl" />;
      case "shield":
        return <FiShield className="text-accent text-2xl" />;
      case "award":
        return <FiAward className="text-accent text-2xl" />;
      default:
        return <FiCheckCircle className="text-accent text-2xl" />;
    }
  };

  return (
    <div
      ref={targetRef}
      className="min-h-screen bg-stone-950 text-white -mt-18 pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden"
    >
      {/* 👑 KATMAN 1: PARALLAX ARKA PLAN GÖRSELİ */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        style={{
          backgroundImage: `url('/images/bg_about.webp')`,
          y: yBg,
        }}
        className="absolute top-0 left-0 w-full h-[120%] bg-cover bg-center pointer-events-none z-0"
      />

      {/* KATMAN 2: GRADIENT OVERLAY */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-black/30 via-stone-950/35 to-stone-950/30 pointer-events-none z-1" />

      {/* 👑 BÖLÜM 1: HERO / BAŞLIK KISMI */}
      <div className="max-w-5xl mx-auto text-center mb-16 relative z-20 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-accent/30 text-accent text-xs uppercase font-bold tracking-[0.25em] mb-4 backdrop-blur-md">
            <span>{upper(t("about.overline", "Kurumsal Ayrıcalık"))}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide mb-6">
            {t("about.titleMain", "Lüks Yaşamı")}{" "}
            <span className="font-bold text-accent">
              {t("about.titleHighlight", "Yeniden Tanımlıyoruz")}
            </span>
          </h1>

          <p className="text-white/80 font-sans text-base sm:text-lg max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
            {t(
              "about.description",
              "15 yılı aşkın tecrübemizle, Türkiye'nin en seçkin lokasyonlarında sadece bir gayrimenkul değil; hayallerinizdeki yaşam tarzını sunuyoruz."
            )}
          </p>
        </motion.div>
      </div>

      {/* 👑 BÖLÜM 2: İSTATİSTİK CAM KARTLARI */}
      <div className="max-w-7xl mx-auto mb-20 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {aboutConfig.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-black/20 backdrop-blur-xl border border-white/15 rounded-3xl p-6 text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-accent/50 transition-colors"
            >
              <span className="font-serif text-3xl sm:text-5xl font-bold text-accent block mb-2">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-white/70 font-medium tracking-wide">
                {t(stat.labelKey)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 👑 BÖLÜM 3: MİSYON & ŞİRKET HİKAYESİ */}
      <div className="max-w-7xl mx-auto mb-20 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-black/20 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 sm:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-white mb-6">
              {t("about.storyTitle", "Vizyonumuz ve Hikayemiz")}
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-4">
              {t("about.storyDesc1")}
            </p>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              {t("about.storyDesc2")}
            </p>
          </div>

          <div className="lg:col-span-5 relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/20">
            <img
              src="/images/hero.webp"
              alt="Luxury Real Estate"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-60" />
          </div>
        </motion.div>
      </div>

      {/* 👑 BÖLÜM 4: AVANTAJLAR VE DEĞERLER */}
      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {aboutConfig.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="bg-black/20 backdrop-blur-xl border border-white/15 rounded-3xl p-8 hover:border-accent/60 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-accent/40 transition-colors">
                  {getFeatureIcon(feature.icon)}
                </div>

                <h3 className="font-sans text-xl font-semibold text-white mb-3 group-hover:text-accent transition-colors">
                  {t(feature.titleKey)}
                </h3>

                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  {t(feature.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;