import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

// Bileşenler
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./pages/About";
import Comments from "./components/Comments";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import FeaturedListings from "./components/FeaturedListings";
import Listings from "./pages/Listings"
import Blog from "./pages/Blog";
import ScrollToTop from "./components/ScrollToTop";


// 🏠 ANA SAYFA SAYFASI (Home Page)
const HomePage = () => (
  <>
    <Hero />
    <FeaturedListings />
  </>
);

// 📖 HAKKIMIZDA SAYFASI (About Page)
const AboutPage = () => (
  <>
  <About />
  </>
);

// 🍽️ MENÜ SAYFASI (Menu Page)
const ListingsPage = () => (
  <>
    <Listings />
  </>
);

// 📞 İLETİŞİM SAYFASI (Contact Page)
const BlogPage = () => (
  <>
    <Blog />
  </>
);

// 📞 İLETİŞİM SAYFASI (Contact Page)
const ContactPage = () => (
  <>
    <Contact />
  </>
);

function App() {
  const { t, i18n } = useTranslation();

  // 👑 Dil değiştiğinde veya sayfa yüklendiğinde sekme başlığını günceller
  useEffect(() => {
    document.title = t("webTitle", "Varsayılan Site Başlığı");
  }, [t, i18n.language]);
  return (
    <div className="min-h-screen bg-brand-cream flex flex-col justify-between">
      {/* Sayfa geçişlerinde ekranı en üste taşır */}
      <ScrollToTop />

      {/* Her sayfada sabit duran üst menü */}
      <Navbar />

      {/* Rota Tanımları (Multi-page yönlendirmeleri) */}
      <main className="flex-grow pt-18">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      {/* Her sayfada sabit duran alt bilgi */}
      <Footer />
    </div>
  );
}

export default App;