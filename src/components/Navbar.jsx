import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp, IoCallOutline } from "react-icons/io5";
import { useConfig } from "../hooks/useConfig";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/LanguageSwitcher";
import config from "../config";

const Navbar = ({ theme, isModalOpen, toggleModal }) => {
  const { upper } = useConfig();
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const phoneNumber = config?.contact?.phone || "+90 555 123 45 67";
  const phoneTelLink = `tel:${phoneNumber.replace(/\s+/g, "")}`;

  const handleNav = useCallback(() => {
    setNav((prev) => !prev);
  }, []);

  // SCROLL DURUMU TAKİBİ
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ROTA / SAYFA LİNKLERİ
  const navItems = useMemo(
    () => [
      { path: "/", label: t("common.home") },
      { path: "/listings", label: t("common.listings") },
      { path: "/about", label: t("common.about") },
      { path: "/blog", label: t("common.blog") },
      { path: "/contact", label: t("common.contact") },
    ],
    [t, i18n.language]
  );

  return (
    <>
      {/* 👑 BEYAZ KENARLIĞI TEMİZLENMİŞ & AKICI GEÇİŞLİ NAVBAR */}
      <div
        className={`fixed top-0 left-0 w-full h-18 z-50 transition-all duration-500 contain-layout border-none outline-none ${
          scrolled
            ? "bg-black/50 backdrop-blur-md shadow-xl"
            : "bg-gradient-to-b from-black/75 via-black/30 to-transparent"
        }`}
      >
        {/* DİL BUTONU */}
        <div className="absolute lg:right-8 lg:left-auto left-6 top-1/2 -translate-y-1/2 z-[160] flex items-center">
          <LanguageSwitcher />
        </div>

        {/* ANA KAPSAYICI */}
        <div className="relative flex justify-end lg:justify-between items-center h-full pl-4 pr-6 lg:pl-8 lg:pr-24 max-w-[1240px] mx-auto text-white">
          
          {/* MASAÜSTÜ / ANA LOGO */}
          <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 xl:-translate-x-15 flex flex-col lg:flex-1 lg:justify-start lg:items-start justify-center items-center">
            <Link
              to="/"
              className="cursor-pointer focus:outline-none"
              aria-label={config?.contact?.name || "Logo"}
            >
              <div 
                className="w-28 h-12 lg:w-40 lg:h-14 bg-contain bg-no-repeat bg-center select-none transition-all duration-300 drop-shadow-md"
                style={{ backgroundImage: 'var(--logo-url)' }}
              />
            </Link>
          </div>

          {/* MASAÜSTÜ MENÜ LİNKLERİ & TELEFON BUTONU */}
          <div className="hidden lg:flex items-center space-x-6 mx-auto">
            <ul className="flex font-medium uppercase tracking-widest text-sm items-center">
              {navItems.map((item) => (
                <li key={item.path} className="font-sans p-4 text-white/90 drop-shadow-sm">
                  <Link
                    to={item.path}
                    className={`pb-1 transition-colors duration-300 outline-none focus:outline-none focus:text-accent focus-visible:text-accent active:text-accent ${
                      location.pathname === item.path
                        ? "border-b-2 border-accent text-accent font-semibold"
                        : "hover:text-accent hover:cursor-pointer"
                    }`}
                  >
                    {upper(item.label)}
                  </Link>
                </li>
              ))}
            </ul>

            {/* 📞 MASAÜSTÜ ÇERÇEVELİ TELEFON BUTONU */}
            <a
              href={phoneTelLink}
              className="flex items-center gap-2 px-4 py-2 border-2 border-accent text-accent hover:bg-accent hover:text-white focus:bg-accent focus:text-white rounded-full transition-all duration-300 text-xs tracking-wider font-semibold shadow-md backdrop-blur-sm outline-none focus:outline-none"
            >
              <IoCallOutline size={16} />
              <span>{phoneNumber}</span>
            </a>
          </div>

          {/* MOBİL HAMBURGER İKONU */}
          <div className="flex lg:hidden justify-end items-center z-[150]">
            <div onClick={handleNav} className="cursor-pointer p-1 text-white outline-none focus:outline-none">
              {nav ? (
                <AiOutlineClose size={22} />
              ) : (
                <AiOutlineMenu size={22} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBİL MENÜ KARARTMA (BACKDROP) */}
      {nav && (
        <div
          onClick={handleNav}
          className="fixed inset-0 w-full h-full bg-black/60 z-[140] animate-fade-in transition-all duration-300"
        />
      )}

      {/* MOBİL MENÜ ÇEKMECESİ */}
      <div
        className={
          nav
            ? "fixed left-0 top-0 w-[87%] max-w-[400px] h-screen border-r border-white/10 bg-black/15 text-white ease-in-out duration-500 z-[150] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto backdrop-blur-xl"
            : "fixed -left-full top-0 h-screen w-0 p-6 bg-black ease-in-out duration-500 z-[150]"
        }
      >
        <div>
          {/* MOBİL ÇEKMECE LOGOSU */}
          <div className="mb-8 select-none">
            <Link
              to="/"
              onClick={() => setNav(false)}
              className="cursor-pointer focus:outline-none inline-block"
              aria-label={config?.contact?.name || "Logo"}
            >
              <div 
                className="w-32 h-14 bg-[var(--logo-url)] bg-contain bg-no-repeat bg-left transition-all duration-300"
              />
            </Link>
          </div>

          {/* LİNKLER */}
          <ul className="text-white uppercase tracking-widest text-sm font-medium space-y-2">
            {navItems.map((item) => (
              <li key={item.path} className="p-4 border-b border-white/10">
                <Link
                  to={item.path}
                  onClick={() => setNav(false)}
                  className={`pb-1 block w-full text-left cursor-pointer outline-none focus:outline-none focus:text-accent focus-visible:text-accent active:text-accent ${
                    location.pathname === item.path
                      ? "border-l-8 pl-2 py-1 border-accent text-accent font-semibold"
                      : "hover:text-accent"
                  }`}
                >
                  {upper(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 📞 MOBİL MENÜ EN ALT TELEFON BUTONU */}
        <div className="pt-6 mt-6 border-t border-white/10">
          <a
            href={phoneTelLink}
            onClick={() => setNav(false)}
            className="flex items-center justify-center gap-2.5 w-full py-3 border border-accent text-accent hover:bg-accent hover:text-white focus:bg-accent focus:text-white rounded-full transition-all duration-300 text-xs tracking-widest font-bold uppercase shadow-sm outline-none focus:outline-none"
          >
            <IoCallOutline size={18} />
            <span>{phoneNumber}</span>
          </a>
        </div>
      </div>

    </>
  );
};

export default React.memo(Navbar);