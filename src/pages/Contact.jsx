import React, { useState, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  IoLocationOutline,
  IoTimeOutline,
  IoCallOutline,
  IoMailOutline,
  IoPaperPlaneOutline,
} from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { useConfig } from "../hooks/useConfig";
import { submitForm } from "../lib/submitForm";

// 👑 ANIMASYON VARYANTLARI
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Contact = () => {
  const { t } = useTranslation();
  const { currentConfig: config, upper } = useConfig(); // the hook exports currentConfig, so config was undefined before

  // Scroll ve InView Referansı
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  // 👑 PARALLAX İÇİN SCROLL DİNLENMESİ
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  // Form State'leri
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error

  // Form input değişim takibi
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form gönderme işleyici
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      setStatus(await submitForm(formData, { email: config?.contact?.email, subject: t("contact.title") }));
    } catch {
      setStatus("error");
    }
  };

  // Google Maps Embed URL
  const mapAddress = encodeURIComponent(
    config?.contact?.address || "Antalya, Turkey"
  );
  const googleMapsUrl = `https://maps.google.com/maps?q=${mapAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div
      ref={sectionRef}
      id="contact"
      className="min-h-screen bg-stone-950 text-white -mt-18 pt-28 pb-24 px-4 md:px-8 relative z-10 overflow-hidden"
    >
      {/* 👑 KATMAN 1: PARALLAX ARKA PLAN GÖRSELİ */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        style={{
          backgroundImage: `url('/images/bg_contact.webp')`,
          y: yBg,
        }}
        className="absolute top-0 left-0 w-full h-[120%] bg-cover bg-center pointer-events-none z-0"
      />

      {/* KATMAN 2: GRADIENT OVERLAY */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-black/80 via-black/50 to-transparent pointer-events-none z-1" />

      {/* 👑 BÖLÜM 0: SARI VURGULU CAM BAŞLIK ALANI */}
      <div className="max-w-5xl mx-auto text-center mb-12 relative z-20 pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-accent/30 text-accent text-xs uppercase font-bold tracking-[0.25em] mb-4 backdrop-blur-md">
            <span>{upper(t("contact.overline", "Bize Ulaşın"))}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-wide mb-4">
            {t("contact.titleMain", "İletişime")}{" "}
            <span className="font-bold text-accent">
              {t("contact.titleHighlight", "Geçin")}
            </span>
          </h1>

          <p className="text-white/80 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t(
              "contact.tagline",
              "Hayalinizdeki lüks mülkü bulmak veya portföyünüzü değerlendirmek için uzman ekibimizle tanışın."
            )}
          </p>
        </motion.div>
      </div>

      {/* 👑 ANA İÇERİK (SOL: BİLGİLER + FORM, SAĞ: HARİTA) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch relative z-20">
        {/* 👈 SOL KOLON (İletişim Kartları + Form) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          {/* İletişim Bilgileri Kartları (Sıralı Animasyon) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {/* ADRES */}
            <motion.div
              variants={itemVariants}
              className="bg-black/20 backdrop-blur-xl border border-white/15 rounded-2xl p-5 flex flex-col items-center text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-accent/50 transition-colors"
            >
              <div className="p-3 bg-accent/10 border border-accent/20 rounded-full text-accent mb-3">
                <IoLocationOutline size={22} />
              </div>
              <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                {config?.contact?.address ||
                  "Atatürk Cad. No:123, Muratpaşa / Antalya"}
              </p>
            </motion.div>

            {/* ÇALIŞMA SAATLERİ */}
            <motion.div
              variants={itemVariants}
              className="bg-black/20 backdrop-blur-xl border border-white/15 rounded-2xl p-5 flex flex-col items-center text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-accent/50 transition-colors"
            >
              <div className="p-3 bg-accent/10 border border-accent/20 rounded-full text-accent mb-3">
                <IoTimeOutline size={22} />
              </div>
              <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                {t("contact.workingdays", "Pazartesi - Cumartesi")}
                <br />
                <span className="font-semibold text-accent">
                  {config?.contact?.workingHours?.hours || "09:00 - 19:00"}
                </span>
              </p>
            </motion.div>

            {/* TELEFON */}
            <motion.div
              variants={itemVariants}
              className="bg-black/20 backdrop-blur-xl border border-white/15 rounded-2xl p-5 flex flex-col items-center text-center shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-accent/50 transition-colors"
            >
              <div className="p-3 bg-accent/10 border border-accent/20 rounded-full text-accent mb-3">
                <IoCallOutline size={22} />
              </div>
              <a
                href={`tel:${config?.contact?.phone || "+902421234567"}`}
                className="text-white/80 text-xs sm:text-sm hover:text-accent transition-colors font-mono"
              >
                {config?.contact?.phone || "+90 (242) 123 45 67"}
              </a>
            </motion.div>
          </motion.div>

          {/* 📝 İLETİŞİM FORMU (Cam Morfizmi) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="bg-black/20 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative overflow-hidden"
          >
            <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-white mb-6 flex items-center gap-2">
              <IoMailOutline className="text-accent" />
              {upper(t("common.contact_us", "Bize Mesaj Gönderin"))}
            </h3>

            {status === "sent" || status === "mailto" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-center font-medium text-sm my-8"
              >
                🎉{" "}
                {t(status === "sent" ? "contact.successMessage" : "contact.mailtoMessage")}
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* AD SOYAD */}
                  <div>
                    <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1.5">
                      {t("common.name_surname", "Adınız Soyadınız")} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ahmet Yılmaz"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  {/* E-POSTA */}
                  <div>
                    <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1.5">
                      {t("common.email", "E-Posta Adresiniz")} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ahmet@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                {/* TELEFON */}
                <div>
                  <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1.5">
                    {t("common.phone_number", "Telefon Numaranız")}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="0555 123 45 67"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                {/* MESAJ */}
                <div>
                  <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1.5">
                    {t("common.message", "Mesajınız")} *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={
                      t("common.your_message", "Mesajınızı yazın") + "..."
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                  ></textarea>
                </div>

                {/* GÖNDER BUTONU */}
                {status === "error" && (
                  <p role="alert" className="text-red-500 text-sm font-medium">{t("contact.errorMessage")}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-accent hover:bg-hover text-stone-950 font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-xs sm:text-sm mt-2"
                >
                  <IoPaperPlaneOutline size={18} />
                  {t("common.send", "Mesaj Gönder")}
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* 👉 SAĞ KOLON (Google Harita Konumu - Cam Çerçeveli) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="lg:col-span-5 h-[350px] lg:h-auto min-h-[350px] bg-black/20 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative p-2"
        >
          <iframe
            title="Google Maps"
            src={googleMapsUrl}
            className="w-full h-full border-0 rounded-2xl grayscale contrast-125 opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;