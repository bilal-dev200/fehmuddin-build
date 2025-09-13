"use client";

import { FaHome } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categoriesApi } from "@/lib/api/category";

// Navbar Component
const Navbar = () => {
    const [navItems, setNavItems] = useState([]);
 useEffect(() => {
    categoriesApi
      .getCategories() 
      .then((res) => {
        
        if (res?.data) {
          const formatted = res.data.map((cat) => ({
            name: cat.name,
            href: `/${cat.slug}`, 
          }));
          setNavItems(formatted);
        }
      });
  }, []);

  // const navItems = [
  //   { name: "ای میگزین", href: "/emagazine" },
  //   { name: "اخبارِ اسلام", href: "/news" },
  //   { name: "بزم ادب", href: "/bazaad-adab" },
  //   { name: "باغچہ اطفال", href: "/children-garden" },
  //   { name: "خواتین", href: "/women" },
  //   { name: "جوانان ملت", href: "/youth" },
  //   { name: "مضامین", href: "/articles" },
  //   { name: "اصلاحی سلسلہ", href: "/DawatEFikr" },
  //   { name: "فہم و فکر", href: "/country" },
  //   { name: "ہوم پیج", href: "/" }
  // ];

  return (
    <div className="bg-[#72253e] text-white px-2 md:px-4 py-3 flex flex-col md:flex-row justify-between items-center rtl text-[18px] gap-3">
      <div className="flex flex-wrap justify-center md:justify-start rtl divide-x divide-white/60 text-center space-x-reverse">
        {navItems.map((item, idx) => (
          <Link key={idx} href={item.href}>
            <span className="px-2 md:px-3 hover:underline cursor-pointer inline-block">
              {item.name}
            </span>
          </Link>
        ))}
      </div>

      <Link href="/">
        <div className="flex items-center gap-1 md:gap-2 px-2 cursor-pointer">
          <span className="text-[20px]">ہوم پیج</span>
          <FaHome className="text-white text-lg md:text-xl" />
        </div>
      </Link>
    </div>
  );
};

export default function PageWithNavbarAndBanner() {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Banner Section */}
      <div className="flex flex-col md:flex-row gap-4 mt-6 md:mt-8 px-4">
        <img
          src="/Rectangle 205.png"
          alt="Banner 1"
          className="rounded-lg w-full md:w-2/3 cursor-pointer"
        />
        <img
          src="/Rectangle 204.png"
          alt="Banner 2"
          className="rounded-lg w-full md:w-1/3 cursor-pointer"
        />
      </div>
    </div>
  );
}
