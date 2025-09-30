"use client";

import { FaHome } from "react-icons/fa";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi"; // hamburger & close icon

import { useEffect, useState } from "react";
import { categoriesApi } from "@/lib/api/category";
import { usePathname } from "next/navigation";
import useCategoryStore from "@/lib/store/categoryStore";

const Navbar = () => {
  const [navItems, setNavItems] = useState([]);
  const pathname = usePathname();
  const decodedPath = decodeURIComponent(pathname);
  const [isOpen, setIsOpen] = useState(false); // ✅ sidebar state

  const { categories, fetchCategories } = useCategoryStore();


  useEffect(() => {
    fetchCategories(); // ✅ store se call
  }, [fetchCategories]);

  useEffect(() => {
    console.log("NAV", navItems);
  }, [navItems]);

  useEffect(() => {
    console.log("Current Pathname 👉", pathname);
    console.log("NavItems 👉", navItems);
  }, [pathname, navItems]);
  const handleCategoryClick = (id) => {
    console.log("Selected Category ID:", id);
    setIsOpen(false);
  };


  return (

   
    <div className="bg-[#72253e] text-white px-2 md:px-4 py-3 flex flex-col md:flex-row justify-between items-center rtl text-[18px] gap-3">
      {/* Nav Items */}
      <button
        className="md:hidden text-3xl"
        onClick={() => setIsOpen(true)}
      >
        <HiMenu />
      </button>
<div className="hidden md:flex flex-wrap justify-center md:justify-start rtl divide-x divide-white/60 text-center space-x-reverse">
        {categories.map((item, idx) => {
          const isActive = decodedPath === item.href;
          return (
            <Link
              onClick={() => handleCategoryClick(item.id)}
              key={idx}
              href={`${item.href}?slug=${item.slug}`}   // ✅ ab slug use karenge
            >
              <span className="relative px-2 md:px-3 cursor-pointer inline-block">
                {item.name}
                {isActive && (
                  <span className="absolute left-0 right-10 top-[38px] -bottom-1 mx-auto h-[3px] w-full bg-[#1CAAF6] rounded-full"></span>
                )}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Home Link */}
      <Link href="/">
        <div className="relative flex items-center gap-1 md:gap-2 px-2 cursor-pointer">
          <span className="text-[20px]">ہوم پیج</span>
          <FaHome className="text-lg md:text-xl" />

          {pathname === "/" && (
            <span className="absolute left-0 right-10 top-[38px] -bottom-1 mx-auto h-[3px] w-full bg-[#1CAAF6] rounded-full"></span>
          )}
        </div>
      </Link>
      {/* ✅ Mobile Sidebar Drawer */}
{isOpen && (
  <div className="fixed inset-0 z-50 flex md:hidden">
    {/* Overlay */}
    <div
      className="absolute inset-0 bg-black/50"
      onClick={() => setIsOpen(false)}
    ></div>

    {/* Sidebar Content */}
    <div className="relative bg-[#72253e] w-64 p-5 space-y-6 text-white animate-slide-in">
      {/* Close button */}
      <button
        className="absolute top-3 right-3 text-3xl"
        onClick={() => setIsOpen(false)}
      >
        <HiX />
      </button>

      {/* Home link */}
      <Link
        href="/"
        onClick={() => setIsOpen(false)}
        className={`block text-lg ${
          pathname === "/" ? "text-[#1CAAF6]" : ""
        }`}
      >
        ہوم پیج
      </Link>

      {/* Categories */}
      {categories.map((item) => {
        const isActive = decodedPath === item.href;
        return (
          <Link
            key={item.id}
            href={`${item.href}?slug=${item.slug}`}
            onClick={() => handleCategoryClick(item.id)}
            className={`block text-lg ${
              isActive ? "text-[#1CAAF6]" : ""
            }`}
          >
            {item.name}
          </Link>
        );
      })}
    </div>
  </div>
)}

    </div>

  );
};


export default function PageWithNavbarAndBanner() {
  const [banners, setBanners] = useState([]);
  // useEffect(() => {
  //   categoriesApi.Banner().then((res) => {   // 👈 yahan () lagao
  //     if (res?.data) {
  //       setBanners(res.data);
  //       console.log(res.data, "ddd");
  //     }
  //   });
  // }, []);
  useEffect(() => {
    categoriesApi.Banner().then((res) => {
      if (res?.data) {
        // order field ke hisaab se sort kar liya
        const sorted = res.data.sort((a, b) => a.order - b.order);
        setBanners(sorted);
      }
    });
  }, []);

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Banner Section */}
      {/* <div className="flex flex-col md:flex-row gap-4 mt-6 md:mt-8 px-4">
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
      </div> */}
<div className="container mx-auto flex flex-col md:flex-row gap-4 mt-6 md:mt-8 px-4">
  {banners.length > 0 ? (
    <>
      {/* Left Banner */}
      {banners[1] && (
        <img
          src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${banners[1]?.url}`}
          alt={banners[1]?.title || "Banner 1"}
          className="rounded-[24px] w-full md:w-2/3 aspect-[16/9] object-cover cursor-pointer"
        />
      )}

      {/* Right Banner */}
      {banners[0] && (
        <img
          src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${banners[0]?.url}`}
          alt={banners[0]?.title || "Banner 2"}
          className="rounded-[24px] w-full md:w-1/3 aspect-[16/9] object-cover cursor-pointer"
        />
      )}
    </>
  ) : (
    <>
      {/* Default Images */}
      <img
        src="/Rectangle 205.png"
        alt="Banner 1"
        className="rounded-[24px] w-full md:w-2/3 aspect-[16/9] object-cover cursor-pointer"
      />
      <img
        src="/Rectangle 204.png"
        alt="Banner 2"
        className="rounded-[24px] w-full md:w-1/3 aspect-[16/9] object-cover cursor-pointer"
      />
    </>
  )}
</div>



    </div>
  );
}
