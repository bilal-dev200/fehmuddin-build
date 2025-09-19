"use client";
import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import "swiper/css";
import { Archivo_Black } from "next/font/google";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
});

const DawatEFikrSwiper = ({ sub }) => {
  const swiperRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  // const cards = [
  //   {
  //     url: "/Rectangle 691.png",
  //     title: "مفتی محمد توحید",
  //     desc: "خود احتسابی کا موقع   اور خواتین کی ترقی پر مؤثر انداز میں روشنی۔",
  //   },
  //   {
  //     url: "/Rectangle 690.png",
  //     title: "حجاب سید",
  //     desc: "خواتین کے حقوق دینی شعور کو اجاگر کرنے والی تحریریں۔"
  //   },
  //   {
  //     url: "/Rectangle 676.png",
  //     title: "مفتی محمد رشید",
  //     desc: "مسائل پوچھیے اور سیکھیے اور نوجوانوں کے لیے رہنمائی سے بھرپور تحریریں۔"
  //   },
  //   {
  //     url: "/Rectangle 679.png",
  //     title: "حکیم شمیم احمد  ",
  //     desc: "  خوش رہنے کا فن کی افادیت پر علمی انداز سے روشنی۔ ",
  //   },
  //   {
  //     url: "/Rectangle 691.png",
  //     title: "مفتی محمد توحید",
  //     desc: "خود احتسابی کا موقع   اور خواتین کی ترقی پر مؤثر انداز میں روشنی۔",
  //   },
  //   {
  //     url: "/Rectangle 690.png",
  //     title: "حجاب سید",
  //     desc: "خواتین کے حقوق دینی شعور کو اجاگر کرنے والی تحریریں۔"
  //   },
  //   {
  //     url: "/Rectangle 676.png",
  //     title: "مفتی محمد رشید",
  //     desc: "مسائل پوچھیے اور سیکھیے اور نوجوانوں کے لیے رہنمائی سے بھرپور تحریریں۔"
  //   },
  //   {
  //     url: "/Rectangle 679.png",
  //     title: "حکیم شمیم احمد  ",
  //     desc: "  خوش رہنے کا فن کی افادیت پر علمی انداز سے روشنی۔ ",
  //   },
  // ];
  const cards = sub?.books || [];

  console.log('sub.name', !!Number(sub.name))
  console.log('sub.test', !!Number('test'))

  return (
    <div className=" mx-auto mt-5 bg-white w-full px-4 md:px-6 font-urdu">
      {/* Title and Arrows */}
      <div className="flex items-center justify-between mb-4">
        <div className="w-full flex justify-center relative">
          {/* <div className="bg-gradient-to-r from-[#72253e] to-[#7a2f5a] text-white text-lg md:text-2xl font-bold px-10 py-2 rounded-full w-[200px] text-center">
            {sub.name}
          </div> */}
          <div
            className={`bg-gradient-to-r from-[#72253e] to-[#7a2f5a] text-white font-bold px-10 py-2 rounded-full w-[200px] text-center 
    ${!isNaN(Number(sub.name)) ? `${archivoBlack.className} text-[24px]` : "text-[24px] md:text-2xl font-urdu"}`}
          >
            {sub.name}
          </div>
          {/* Custom Arrows */}
          <div className="absolute -right-4 md:right-0 top-1/2 -translate-y-1/2 flex gap-1">
            {/* Left = Next */}
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="border border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center"
            >
              <FaArrowLeft size={12} />
            </button>

            {/* Right = Prev */}
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="border border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center"
            >
              <FaArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-[5px] bg-gray-300 rounded-md overflow-hidden mt-10 mb-4">
        <div
          className="h-full bg-[#72253e] transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Swiper */}
      <Swiper
        dir="rtl"
        className="m-auto"
        spaceBetween={20}
        slidesPerView={1.5}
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
          640: { slidesPerView: 2.3 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 6 },
        }}
        className="w-full"
      >
        {cards.map((card, index) => (
          <SwiperSlide key={index} className="  ">
            <a
              dir="rtl"
              href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.pdfLink}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* <div dir="rtl"  className="bg-white  rounded-xl mt-10 mb-20 shadow hover:shadow-md transition duration-300">
                <img
                  src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.image}`}
                  alt={card.name}
                  className="w-full h-70 object-cover rounded-t-xl"
                />
                <div className="p-3 text-right text-[12px] text-black">
                  <h4 className="font-bold mb-1">{card.name}</h4>
                  <p className="text-[12px]">{card.description}</p>
                </div>
              </div> */}
              <div
                dir="rtl"
                className="bg-white rounded-xl mt-10 mb-20 shadow hover:shadow-md transition duration-300 h-[350px] flex flex-col"
              >
                <img
                  src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.image}`}
                  alt={card.name}
                  className="w-full h-[220px] object-cover rounded-t-xl"
                />
                <div className="p-3 text-right  text-black flex-1 flex flex-col">
                  <h4 className="font-bold text-[16px] mb-1 line-clamp-1">{card.name}</h4>
                  <p className="text-sm line-clamp-3">{card.description}</p>
                </div>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default DawatEFikrSwiper;

