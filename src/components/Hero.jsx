import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Typewriter from "typewriter-effect";
import { useTranslation } from "react-i18next";
import Searchbar from "./Searchbar";

const Hero = () => {
  const { t, i18n } = useTranslation();
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);

  const typewriterStrings = t("hero.typewriter", { returnObjects: true });

  return (
    /* 👑 1. Section seviyesindeki 'overflow-hidden' kaldırıldı, katman sırası 'relative z-30' yapıldı */
    <section
      ref={targetRef}
      id="hero"
      className="relative z-30 w-full h-screen min-h-[650px] flex items-center justify-center -mt-18 pt-18"
    >
      {/* 👑 2. KATMAN 1: Arka Plan Görseli (Paralaksın dışarı taşmaması için overflow-hidden buraya taşındı) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          style={{
            backgroundImage: `url('/images/hero.webp')`,
            y: yBg,
          }}
          className="w-full h-[120%] bg-cover bg-center"
        />
      </div>

      {/* KATMAN 2: Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-1 pointer-events-none" />

      {/* KATMAN 3: İçerik Kapsayıcısı */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 flex flex-col items-center text-center">
        
        {/* 👑 SCROLL İLE FADE-OUT OLAN BAŞLIK / SLOGAN */}
        <motion.div 
          style={{ opacity: textOpacity, y: textY }}
          className="mb-6 sm:mb-8 font-serif text-white drop-shadow-md"
        >
          <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wide block mb-2">
            {t("hero.prefix", "Hayalinizdeki")}
          </span>

          <div className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-accent min-h-[1.2em]">
            <Typewriter
              key={i18n.language}
              options={{
                strings: Array.isArray(typewriterStrings)
                  ? typewriterStrings
                  : [
                      "Lüks Villayı Keşfedin.",
                      "Deniz Manzaralı Rezidansı Bulun.",
                      "Penthouse Daireyi İnceleyin.",
                    ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>
        </motion.div>

        {/* 👑 ARAMA ÇUBUĞU (Açılır menünün z-index çakışmaması için 'relative z-40' eklendi) */}
        <motion.div 
          layoutId="searchbar-container"
          layout="position"
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
            mass: 0.8
          }}
          className="w-full transform-gpu relative z-40"
        >
          <Searchbar />
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;