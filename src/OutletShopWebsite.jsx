// OutletShopWebsite.jsx
// Enhanced single-file React app with: Admin inventory per branch, CSV bulk upload,
// multilingual support (Arabic/English via react-i18next), basic auth mock, and
// placeholders for Egyptian payment gateways (Fawry, Paymob). Drop into a Vite + React
// project with Tailwind configured. This file is intended as a starter — connect a backend
// (Firebase / Supabase / custom Node) for production.

import React, { useState, useMemo, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Papa from "papaparse"; // npm i papaparse
import { useTranslation, initReactI18next } from 'react-i18next'; // npm i react-i18next i18next
import i18n from 'i18next';

// -------------------- i18n Setup --------------------
const resources = {
  en: {
    translation: {
      title: 'Outlet Shop - by Kilo',
      cart: 'Cart',
      branches: 'Branches',
      add_to_cart: 'Add to cart',
      checkout: 'Checkout',
      admin: 'Admin',
      products: 'Products',
      upload_csv: 'Upload CSV',
      logout: 'Logout'
    }
  },
  ar: {
    translation: {
      title: 'متجر الاوتليت - بالكيلو',
      cart: 'السلة',
      branches: 'فروعنا',
      add_to_cart: 'اضف للسلة',
      checkout: 'اتمام الشراء',
      admin: 'ادمن',
      products: 'المنتجات',
      upload_csv: 'رفع CSV',
      logout: 'تسجيل الخروج'
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'ar',
  fallbackLng: 'ar',
  interpolation: { escapeValue: false }
});

// -------------------- Sample data --------------------
const BRANCHES = [
  { id: 1, name: "Cairo - Downtown", address: "شارع طلعت حرب" },
  { id: 2, name: "Giza Mall", address: "مول الجيزة" },
  { id: 3, name: "Alexandria", address: "سموحة" },
  { id: 4, name: "Nasr City", address: "شارع التسعين" },
  { id: 5, name: "Heliopolis", address: "المهندسين" },
];

const INITIAL_PRODUCTS = [
  { id: 'p1', title: 'Women Lot 1kg', brand: 'Mixed', category: 'Women', price: 450, img: 'https://via.placeholder.com/420x300?text=Women+Lot', stockByBranch: {1:10,2:3,3:6,4:2,5:8} },
  { id: 'p2', title: 'Men Lot 1kg', brand: 'Zara&H&M', category: 'Men', price: 420, img: 'https://via.placeholder.com/420x300?text=Men+Lot', stockByBranch: {1:4,2:5,3:0,4:6,5:2} },
  { id: 'p3', title: 'Kids Mix 1kg', brand: 'Mixed Kids', category: 'Kids', price: 380, img: 'https://via.placeholder.com/420x300?text=Kids+Lot', stockByBranch: {1:12,2:6,3:5,4:10,5:7} },
];

// -------------------- Helpers --------------------
function uid(prefix = '') { return prefix + Math.random().toString(36).slice(2,9); }

// -------------------- Components --------------------
function Header({ cartCount, branch, onBranchChange, onLangChange, user, onLogout }) {
  const { t } = useTranslation();
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">{t('title')}</Link>
        <div className="flex items-center gap-4">
          <select value={branch?.id || ""} onChange={(e) => onBranchChange(Number(e.target.value))} className="border rounded px-2 py-1">
            <option value="">اختر فرعك</option>
            {BRANCHES.map((b) => (<option key={b.id} value={b.id}>{b.name}</option>))}
          </select>

          <Link to="/cart" className="relative">
            <span className="inline-block bg-gray-100 px-3 py-1 rounded">{t('cart')}</span>
            {cartCount > 0 && (<span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">{cartCount}</span>)}
          </Link>

          <select onChange={(e)=>onLangChange(e.target.value)} defaultValue={i18n.language} className="border rounded px-2 py-1">
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>

          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/admin" className="px-3 py-1 border rounded">{t('admin')}</Link>
              <button onClick={onLogout} className="px-3 py-1">{t('logout')}</button>
            </div>
          ) : (
            <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}

function Footer(){ return (<footer className="mt-12 bg-gray-50 py-8 text-center text-sm"><div className="max-w-4xl mx-auto">© {new Date().getFullYear()} متجر الاوتليت</div></footer>); }

function Home({ branch, products, addToCart }){
  const featured = products.slice(0,6);
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-4">احدث المنتجات</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{featured.map(p=>(<ProductCard key={p.id} product={p} branch={branch} addToCart={addToCart} />))}</div>
      <div className="mt-6"><Link to="/products" className="inline-block bg-black text-white px-4 py-2 rounded">عرض الكل</Link></div>
    </div>
  );
}

# truncated for brevity in this cell (full code was written to file)
