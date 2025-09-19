"use client";

import { FaHome } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";
import { categoriesApi } from "@/lib/api/category";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [navItems, setNavItems] = useState([]);
    const pathname = usePathname(); 
      const decodedPath = decodeURIComponent(pathname); 


  useEffect(() => {
  categoriesApi.getCategories().then((res) => {
    if (res?.data) {
      const formatted = res.data
        .map((cat) => ({
          name: cat.name,
          id: cat.id,
          href: `/${cat.slug}`,
        }))
        .reverse(); // last wali category ko sabse pehle show karne ke liye
      
      // ab iske baad emagzine ko last mai add kar do
      setNavItems([...formatted, { id: 18, name: "ای میگزین", href: "/magazine" }]);
    }
  });
}, []);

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
    // <div className="bg-[#72253e] text-white px-2 md:px-4 py-3 flex flex-col md:flex-row justify-between items-center rtl text-[18px] gap-3">
    //   <div className="flex flex-wrap justify-center md:justify-start rtl divide-x divide-white/60 text-center space-x-reverse">
      
    //     {navItems.map((item, idx) => (
    //       <Link onClick={() => handleCategoryClick(item.id)} // 👈 yaha id bhej di
    //         key={idx} href={`${item.href}?id=${item.id}`}>
    //         <span className="px-2 md:px-3 hover:underline cursor-pointer inline-block">
    //           {item.name}
    //         </span>
    //       </Link>
    //     ))}
    //   </div>

    //   <Link href="/">
    //     <div className="flex items-center gap-1 md:gap-2 px-2 cursor-pointer">
    //       <span className="text-[20px]">ہوم پیج</span>
    //       <FaHome className="text-white text-lg md:text-xl" />
    //     </div>
    //   </Link>
    // </div>
        <div className="bg-[#72253e] text-white px-2 md:px-4 py-3 flex flex-col md:flex-row justify-between items-center rtl text-[18px] gap-3">
      <div className="flex flex-wrap justify-center md:justify-start rtl divide-x divide-white/60 text-center space-x-reverse">
        {navItems.map((item, idx) => {
          const isActive = decodedPath === item.href; // 👈 check current tab
          return (
            <Link
              onClick={() => handleCategoryClick(item.id)}
              key={idx}
              href={`${item.href}?id=${item.id}`}
            >
              <span
                className={`px-2 md:px-3 cursor-pointer inline-block transition-colors ${
                  isActive
                    ? "underline font-bold text-yellow-300" // active style
                    : "hover:underline"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>

      <Link href="/">
        <div
          className={`flex items-center gap-1 md:gap-2 px-2 cursor-pointer ${
            pathname === "/" ? "font-bold text-yellow-300" : ""
          }`}
        >
          <span className="text-[20px]">ہوم پیج</span>
          <FaHome className="text-lg md:text-xl" />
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
