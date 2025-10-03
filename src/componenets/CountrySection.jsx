"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import "swiper/css";
import { Archivo_Black } from "next/font/google";

// const archivoBlack = Archivo_Black({
//   subsets: ["latin"],
//   weight: "400",
// });

const CountrySection = ({ sub }) => {
  const swiperRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [activeBtn, setActiveBtn] = useState(null);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  // Window resize listener
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cards = sub?.books || [];

  // Group cards based on screen size
  const groupedCards = useMemo(() => {
    const size = windowWidth < 768 ? 4 : 8;
    const groups = [];
    for (let i = 0; i < cards.length; i += size) {
      groups.push(cards.slice(i, i + size));
    }
    return groups;
  }, [cards, windowWidth]);

  const urduMonths = [
    "جنوری", "فروری", "مارچ", "اپریل",
    "مئی", "جون", "جولائی", "اگست",
    "ستمبر", "اکتوبر", "نومبر", "دسمبر"
  ];

  const formatYearMonth = (value) => {
    if (!value) return { monthName: "", year: "" };
    const [year, month] = value.split("-");
    const monthIndex = parseInt(month, 10) - 1;
    return { monthName: urduMonths[monthIndex] || "", year };
  };

  // console.log('sub?.name', sub?.name)
  console.log('sub?.name - func', formatYearMonth(sub?.name))

  const { monthName, year } = formatYearMonth(sub?.name);

  return (
    <div dir="rtl" className="bg-white px-4 mt-5 md:px-6 font-urdu" id="Country">
      {/* Title and Arrows */}
      <div className={`flex flex-col md:flex-row items-center justify-center md:justify-center mb-4 gap-3 relative`}>
        {/* Month & Year */}
        <div
          className="bg-gradient-to-r from-[#8E2C62] to-[#5D1F42] 
  border-[#7a2f5a] text-white text-2xl font-bold 
  w-[220px] h-[50px] flex items-center justify-center 
  rounded-full text-center z-10 px-2"
        >
          <span className="mx-1 truncate">{monthName ? monthName : year}</span>
          {/* <span className="mx-1 truncate">{monthName}</span>
          <span className={`text-[24px] ml-1`}>
            {year}
          </span> */}
        </div>


        {/* Navigation Buttons */}
        <div
          className={`flex gap-2 ${windowWidth < 768
            ? "justify-center mt-3 w-full"
            : "absolute right-0 top-1/2 -translate-y-1/2"
            }`}
        >
          {/* Left Button */}
          <button
            onClick={() => {
              swiperRef.current?.slidePrev();
              setActiveBtn("left");
            }}
            className={`px-4 py-2 rounded-full flex items-center justify-center border transition
              ${activeBtn === "left"
                ? "bg-[#7a2f5a] text-white border-[#7a2f5a]"
                : "border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white"
              }`}
          > <FaArrowRight size={14} />
          </button>

          {/* Right Button */}
          <button
            onClick={() => {
              swiperRef.current?.slideNext();
              setActiveBtn("right");
            }}
            className={`px-4 py-2 rounded-full flex items-center justify-center border transition
              ${activeBtn === "right"
                ? "bg-[#7a2f5a] text-white border-[#7a2f5a]"
                : "border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white"
              }`}
          >
            <FaArrowLeft size={14} />

          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-[5px] mt-10 bg-gray-300 rounded-md overflow-hidden mb-4">
        <div
          className="h-full bg-[#72253e] transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Swiper Slides */}
      <Swiper
        spaceBetween={15}
        slidesPerView={1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          const totalSlides = swiper.slides.length - swiper.params.slidesPerView;
          const current = swiper.activeIndex;
          const percent = (current / totalSlides) * 100;
          setProgress(Math.min(percent, 100));
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 1 },
        }}
        className="w-full flex flex-col"
      >
        {groupedCards.map((group, index) => (
          <SwiperSlide key={index}>
           <div
  dir="rtl"
  className={`grid gap-3
    ${sub?.name === "بلاگ"
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"  // BLOG case (3 per row)
      : "grid-cols-2 sm:grid-cols-2 md:grid-cols-4"  // Default case
    }
  `}
>
  {group.map((card, i) => (
    <a
      key={i}
      href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.pdfLink}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
     <div
  className={`bg-white rounded-xl mt-2 mb-4 shadow hover:shadow-md transition duration-200 
    ${sub?.name === "بلاگ"
      ? "flex flex-row items-center px-3 py-4 gap-3"  // BLOG case → image LEFT, text RIGHT
      : "flex items-center px-2 py-2 md:px-3 md:py-3 gap-2 md:gap-3" // Default
    }
  `}
>
  {/* Image */}
  <div
    className={`${sub?.name === "بلاگ"
      ? "w-[120px] h-[120px] md:w-[150px] md:h-[150px]" // Bigger for blog
      : "w-[65px] h-[65px] md:w-[80px] md:h-[80px] flex-shrink-0"
    }`}
  >
    <img
      src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.image}`}
      alt={card.name}
      className="w-full h-full object-cover rounded-md"
    />
  </div>

  {/* Text */}
  <div
    className={`flex-1 ${sub?.name === "بلاگ" ? "text-right" : "text-right"}`}
  >
    <h4
      className={`font-bold mb-1 
        ${sub?.name === "بلاگ" ? "text-[16px] md:text-[18px]" : "text-[14px] md:text-[16px]"}
      `}
    >
      {card.name}
    </h4>
    <p className="text-xs md:text-sm line-clamp-2">{card.description}</p>
  </div>
</div>


    </a>
  ))}
</div>

          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CountrySection;
