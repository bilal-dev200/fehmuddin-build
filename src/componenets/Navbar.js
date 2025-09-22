"use client";

import { FaHome } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categoriesApi } from "@/lib/api/category";
import { usePathname } from "next/navigation";
import useCategoryStore from "@/lib/store/categoryStore";

const Navbar = () => {
  const [navItems, setNavItems] = useState([]);
  const pathname = usePathname();
  const decodedPath = decodeURIComponent(pathname);

  const { categories, fetchCategories } = useCategoryStore();

  // useEffect(() => {
  //   categoriesApi.getCategories().then((res) => {
  //     if (res?.data) {
  //       const formatted = res.data
  //         .map((cat) => ({
  //           name: cat.name,
  //           id: cat.id,
  //           href: `/${cat.slug}`,
  //         }))
  //         .reverse();

  //       setNavItems([{ id: 18, name: "ای میگزین", href: "/magazine" }, ...formatted]);
  //       }
  //   });
  // }, []);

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
  };


  return (

    // <div className="bg-[#72253e] text-white px-2 md:px-4 py-3 flex flex-col md:flex-row justify-between items-center rtl text-[18px] gap-3">
    //   <div className="flex flex-wrap justify-center md:justify-start rtl divide-x divide-white/60 text-center space-x-reverse">
    //     {navItems.map((item, idx) => {
    //       const isActive = decodedPath === item.href; // 👈 check current tab
    //       return (
    //         <Link
    //           onClick={() => handleCategoryClick(item.id)}
    //           key={idx}
    //           href={`${item.href}?id=${item.id}`}
    //         >

    //           <span
    //             className={`px-2 md:px-3 cursor-pointer inline-block transition-colors ${isActive
    //               ? "border-b-2 border-yellow-300 text-yellow-300" // ✅ custom bottom border
    //               : "hover:border-b-2 hover:border-yellow-300"
    //               }`}
    //           >
    //             {item.name}
    //           </span>
    //         </Link>
    //       );
    //     })}
    //   </div>

    //   <Link href="/">
    //     <div className="relative flex items-center gap-1 md:gap-2 px-2 cursor-pointer">
    //       <span className="text-[20px]">ہوم پیج</span>
    //       <FaHome className="text-lg md:text-xl" />

    //       {pathname === "/" && (
    //         <span className="absolute left-0 top-[38px] right-0 -bottom-1 mx-auto h-[3px]  w-full bg-[#1CAAF6] rounded-full"></span>
    //       )}
    //     </div>
    //   </Link>

    // </div>
    <div className="bg-[#72253e] text-white px-2 md:px-4 py-3 flex flex-col md:flex-row justify-between items-center rtl text-[18px] gap-3">
      {/* Nav Items */}
      <div className="flex flex-wrap justify-center md:justify-start rtl divide-x divide-white/60 text-center space-x-reverse">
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
      <div className=" container mx-auto flex flex-col md:flex-row gap-4 mt-6 md:mt-8 px-4">
        {banners.length > 0 ? (
          <>
            <img
              src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${banners[1]?.url}`}
              alt={banners[1]?.title || "Banner 1"}
              className="rounded-lg w-full md:w-2/3 cursor-pointer"
            />
            {banners[1] && (
              <img
                src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${banners[0]?.url}`}
                alt={banners[0]?.title || "Banner 2"}
                className="rounded-lg w-full md:w-1/3 cursor-pointer"
              />
            )}
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}
