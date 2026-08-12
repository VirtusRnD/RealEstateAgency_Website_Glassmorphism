import React, { useState, useRef, useEffect } from 'react';
import { FiSearch, FiMapPin, FiHome, FiDollarSign, FiChevronDown } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { searchbarConfig } from '../config';
import { useConfig } from '../hooks/useConfig';
import { useNavigate } from 'react-router-dom';

const CustomSelect = ({ icon: Icon, label, value, options, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Dışarı tıklandığında menüyü kapat
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    /* 👑 Menü açıldığında z-index katmanını dinamik olarak üst seviyeye z-[100] çıkarıyoruz */
    <div ref={dropdownRef} className={`relative w-full ${isOpen ? 'z-[100]' : 'z-20'}`}>
      {/* Tıklanabilir Seçim Alanı */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl md:rounded-full transition-all duration-300 cursor-pointer border ${
          value !== '' || isOpen
            ? 'bg-white/15 border-accent shadow-[0_0_12px_rgba(245,158,11,0.25)]'
            : 'bg-white/10 border-white/10 hover:border-white/30'
        }`}
      >
        <Icon className="text-lg shrink-0 text-accent" />
        <div className="flex flex-col w-full text-left pr-2 overflow-hidden">
          <label className="text-[10px] uppercase font-bold tracking-widest text-white/60 cursor-pointer">
            {label}
          </label>
          <span className="text-xs sm:text-sm font-medium text-white truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <FiChevronDown
          className={`shrink-0 text-sm transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-accent' : 'text-white/60'
          }`}
        />
      </div>

      {/* 👑 ÖZEL AÇILIR MENÜ (z-[110] ile en üst seviyeye sabitlendi) */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 z-[110] bg-stone-900/95 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden py-1 max-h-60 overflow-y-auto">
          {/* Boş/Varsayılan Seçenek */}
          <div
            onClick={() => {
              onChange('');
              setIsOpen(false);
            }}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
              value === ''
                ? 'bg-accent/20 text-accent font-bold'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {placeholder}
          </div>

          {/* Dinamik Seçenekler */}
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className={`px-4 py-2.5 text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                value === opt.value
                  ? 'bg-accent text-stone-950 font-bold'
                  : 'text-white/90 hover:bg-accent/20 hover:text-accent'
              }`}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Searchbar = ({ onSearch, className = '' }) => {
  const { t } = useTranslation();
  const { upper } = useConfig();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('sale');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const searchData = {
      status: activeTab,
      location,
      propertyType,
      priceRange,
    };
    if (onSearch) {
      onSearch(searchData);
    }
    navigate('/listings', { state: searchData });
  };

  return (
    <div className={`w-full max-w-5xl mx-auto px-4 relative z-40 ${className}`}>
      {/* TABLAR */}
      <div className="flex items-center justify-center sm:justify-normal ml-0 gap-1 mb-0 sm:ml-10">
        <button
          type="button"
          onClick={() => setActiveTab('sale')}
          className={`px-6 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
            activeTab === 'sale'
              ? 'bg-white/20 backdrop-blur-md text-white border-t border-x border-accent shadow-lg'
              : 'bg-black/20 backdrop-blur-xs text-white/70 hover:text-white hover:bg-black/30 border-t border-x border-white/10'
          }`}
        >
          {upper(t("searchbar.tabs.sale", "Satılık"))}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('rent')}
          className={`px-6 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
            activeTab === 'rent'
              ? 'bg-white/20 backdrop-blur-md text-white border-t border-x border-accent shadow-lg'
              : 'bg-black/20 backdrop-blur-xs text-white/70 hover:text-white hover:bg-black/30 border-t border-x border-white/10'
          }`}
        >
          {upper(t("searchbar.tabs.rent", "Kiralık"))}
        </button>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSearchSubmit}
        className="bg-black/15 backdrop-blur-xl border border-white/30 rounded-2xl md:rounded-full p-3 sm:p-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300 relative z-30"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-2 items-center">
          {/* 📍 1. KONUM */}
          <div className="md:col-span-4">
            <CustomSelect
              icon={FiMapPin}
              label={upper(t("searchbar.labels.location", "Konum"))}
              value={location}
              onChange={setLocation}
              placeholder={t("searchbar.placeholders.location", "Şehir veya Bölge Seçin")}
              options={searchbarConfig.locations.map((item) => ({
                value: item.value,
                label: t(item.labelKey),
              }))}
            />
          </div>

          {/* 🏠 2. MÜLK TİPİ */}
          <div className="md:col-span-3">
            <CustomSelect
              icon={FiHome}
              label={upper(t("searchbar.labels.propertyType", "Mülk Tipi"))}
              value={propertyType}
              onChange={setPropertyType}
              placeholder={t("searchbar.placeholders.propertyType", "Tüm Mülkler")}
              options={searchbarConfig.propertyTypes.map((item) => ({
                value: item.value,
                label: t(item.labelKey),
              }))}
            />
          </div>

          {/* 💰 3. FİYAT ARALIĞI */}
          <div className="md:col-span-3">
            <CustomSelect
              icon={FiDollarSign}
              label={upper(t("searchbar.labels.priceRange", "Fiyat Aralığı"))}
              value={priceRange}
              onChange={setPriceRange}
              placeholder={t("searchbar.placeholders.priceRange", "Fiyat Belirtmeyin")}
              options={searchbarConfig.priceRanges.map((item) => ({
                value: item.value,
                label: upper(t(item.labelKey)),
              }))}
            />
          </div>

          {/* 🔍 4. ARAMA BUTONU */}
          <div className="md:col-span-2 flex items-center justify-end">
            <button
              type="submit"
              className="w-full h-12 md:h-12 bg-accent hover:bg-hover text-stone-950 font-bold uppercase tracking-wider text-xs sm:text-sm rounded-xl md:rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-amber-500/30 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <FiSearch size={18} />
              <span>{t("searchbar.labels.searchBtn", "Ara")}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Searchbar;