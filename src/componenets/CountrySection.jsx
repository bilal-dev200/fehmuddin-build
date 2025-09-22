// "use client";

// import React, { useState, useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
// import "swiper/css";

// const CountrySection = ({ sub }) => {
//   const swiperRef = useRef(null);
//   const [progress, setProgress] = useState(0);
//   const cards = sub?.books || [];

//   // const cards = [
//   //   {
//   //     url: "/Rectangle 650.png",
//   //     title: "مولانا کلیم",
//   //     desc: "نوجوانوں کے لیے رہنمائی پر مشتمل بہترین مضامین",
//   //   },
//   //   {
//   //     url: "/Rectangle 651.png",
//   //     title: "درسِ قرآن",
//   //     desc: "دل کو چھو لینے والی قرآن کی باتیں",
//   //   },
//   //   {
//   //     url: "/Rectangle 653.png",
//   //     title: "امراضِ دل",
//   //     desc: "دل کے امراض پر اسلامی اور طبی نقطۂ نظر",
//   //   },
//   //   {
//   //     url: "/Rectangle 654.png",
//   //     title: "نمازِ فجر",
//   //     desc: "فجر کی نماز کی روحانی برکات اور سائنسی فوائد",
//   //   },
//   //     {
//   //     url: "/Rectangle 650.png",
//   //     title: "مولانا کلیم",
//   //     desc: "نوجوانوں کے لیے رہنمائی پر مشتمل بہترین مضامین",
//   //   },
//   //   {
//   //     url: "/Rectangle 651.png",
//   //     title: "درسِ قرآن",
//   //     desc: "دل کو چھو لینے والی قرآن کی باتیں",
//   //   },
//   //   {
//   //     url: "/Rectangle 653.png",
//   //     title: "امراضِ دل",
//   //     desc: "دل کے امراض پر اسلامی اور طبی نقطۂ نظر",
//   //   },
//   //   {
//   //     url: "/Rectangle 654.png",
//   //     title: "نمازِ فجر",
//   //     desc: "فجر کی نماز کی روحانی برکات اور سائنسی فوائد",
//   //   },   {
//   //     url: "/Rectangle 650.png",
//   //     title: "مولانا کلیم",
//   //     desc: "نوجوانوں کے لیے رہنمائی پر مشتمل بہترین مضامین",
//   //   },
//   //   {
//   //     url: "/Rectangle 651.png",
//   //     title: "درسِ قرآن",
//   //     desc: "دل کو چھو لینے والی قرآن کی باتیں",
//   //   },
//   //   {
//   //     url: "/Rectangle 653.png",
//   //     title: "امراضِ دل",
//   //     desc: "دل کے امراض پر اسلامی اور طبی نقطۂ نظر",
//   //   },
//   //   {
//   //     url: "/Rectangle 654.png",
//   //     title: "نمازِ فجر",
//   //     desc: "فجر کی نماز کی روحانی برکات اور سائنسی فوائد",
//   //   },   {
//   //     url: "/Rectangle 650.png",
//   //     title: "مولانا کلیم",
//   //     desc: "نوجوانوں کے لیے رہنمائی پر مشتمل بہترین مضامین",
//   //   },
//   //   {
//   //     url: "/Rectangle 651.png",
//   //     title: "درسِ قرآن",
//   //     desc: "دل کو چھو لینے والی قرآن کی باتیں",
//   //   },
//   //   {
//   //     url: "/Rectangle 653.png",
//   //     title: "امراضِ دل",
//   //     desc: "دل کے امراض پر اسلامی اور طبی نقطۂ نظر",
//   //   },
//   //   {
//   //     url: "/Rectangle 654.png",
//   //     title: "نمازِ فجر",
//   //     desc: "فجر کی نماز کی روحانی برکات اور سائنسی فوائد",
//   //   },
//   // ];

//   // Group cards into chunks of 4 (2 rows × 2 columns)
//   const groupedCards = [];
//   for (let i = 0; i < cards.length; i += 4) {
//     groupedCards.push(cards.slice(i, i + 4));
//   }
//   const urduMonths = [
//     "جنوری", "فروری", "مارچ", "اپریل",
//     "مئی", "جون", "جولائی", "اگست",
//     "ستمبر", "اکتوبر", "نومبر", "دسمبر"
//   ];
//   const formatYearMonth = (value) => {
//     if (!value) return { monthName: "", year: "" };
//     const [year, month] = value.split("-");
//     const monthIndex = parseInt(month, 10) - 1;
//     return {
//       monthName: urduMonths[monthIndex] || "",
//       year,
//     };
//   };
//   const { monthName, year } = formatYearMonth(sub?.name);

//   return (
//     <div dir="rtl" className="bg-white px-4 md:px-12 font-urdu" id="Country">
//       {/* Title and Arrows */}
//       <div className="flex items-center justify-between mb-4">
//         <div className="w-full flex justify-center relative">
//          <div className="bg-gradient-to-r from-[#72253e] to-[#7a2f5a] text-white text-lg md:text-xl font-bold px-10 py-2 rounded-full w-[200px] text-center">

//             <span>{monthName}</span>
//             <span>{year}</span>
//           </div>



//           <div dir="ltr" className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-1">
//             {/* Left = Next */}
//             <button
//               onClick={() => swiperRef.current?.slideNext()}
//               className="border border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center"
//             >
//               <FaArrowLeft size={12} />
//             </button>

//             {/* Right = Prev */}
//             <button
//               onClick={() => swiperRef.current?.slidePrev()}
//               className="border border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center"
//             >
//               <FaArrowRight size={12} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Progress bar */}
//       <div className="w-full h-[5px] bg-gray-300 rounded-md overflow-hidden mt-15 mb-4">
//         <div
//           className="h-full bg-[#72253e] transition-all duration-300"
//           style={{ width: `${progress}%` }}
//         ></div>
//       </div>

//       {/* Swiper Slides */}
//       <Swiper
//         spaceBetween={20}
//         slidesPerView={1.2}
//         onSwiper={(swiper) => {
//           swiperRef.current = swiper;
//         }}
//         onSlideChange={(swiper) => {
//           const totalSlides = swiper.slides.length - swiper.params.slidesPerView;
//           const current = swiper.activeIndex;
//           const percent = (current / totalSlides) * 100;
//           setProgress(Math.min(percent, 100));
//         }}
//         breakpoints={{
//           640: { slidesPerView: 1.2 },
//           768: { slidesPerView: 1.5 },
//           1024: { slidesPerView: 2 },
//         }}
//         className="w-full"
//       >
//         {groupedCards.map((group, index) => (
//           <SwiperSlide key={index}>
//             <a
//               dir="rtl"
//               href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${group.pdfLink}`}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <div dir="rtl" className="grid grid-cols-2 gap-4">
//                 {group.map((card, i) => (
//                   <a
//                     key={i}
//                     href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.pdfLink}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="block"
//                   >
//                     <div
//                       className="bg-white rounded-xl mt-4 mb-6 shadow hover:shadow-md transition duration-200 flex items-center px-3 py-2 gap-3"
//                     >
//                       {/* Image left side */}
//                       <div className="w-[80px] h-[80px] flex-shrink-0">
//                         <img
//                           src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.image}`}
//                           alt={card.name}
//                           className="w-full h-full object-cover rounded-md"
//                         />
//                       </div>

//                       {/* Content right side */}
//                       <div dir="rtl" className="text-right flex-1">
//                         <h4 className="font-bold text-[16px] mb-1">{card.name}</h4>
//                         <p className="text-sm">{card.description}</p>
//                       </div>
//                     </div>
//                   </a>
//                 ))}

//               </div>

//             </a> </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default CountrySection;

"use client";

import React, { useState, useRef, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import "swiper/css";
import { Archivo_Black } from "next/font/google";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
});
const CountrySection = ({ sub }) => {
  const swiperRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const cards = sub?.books || [];

  // Group cards into chunks of 4 (2 rows × 2 columns)
  // const groupedCards = [];
  // for (let i = 0; i < cards.length; i += 8) {
  //   groupedCards.push(cards.slice(i, i + 8));
  // }
// const groupSize = typeof window !== "undefined" && window.innerWidth < 768 ? 4 : 8;
// for (let i = 0; i < cards.length; i += groupSize) {
//   groupedCards.push(cards.slice(i, i + groupSize));
// }
const groupedCards = useMemo(() => {
    const size =
      typeof window !== "undefined" && window.innerWidth < 768 ? 4 : 8; // 4 cards for mobile, 8 for desktop
    const groups = [];
    for (let i = 0; i < cards.length; i += size) {
      groups.push(cards.slice(i, i + size));
    }
    return groups;
  }, [cards]);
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

  const { monthName, year } = formatYearMonth(sub?.name);

  return (
    <div dir="rtl" className="bg-white px-4 mt-5 md:px-6 font-urdu" id="Country">
      {/* Title and Arrows */}
      <div className="flex items-center justify-between mb-4">
        <div className="w-full flex justify-center relative">
          <div className="bg-[#72253e] gap-3 text-white text-2xl md:text-2xl font-bold px-10 py-2 rounded-full w-[200px] text-center">
            <span className="mx-1">{monthName}</span>
            <span
              className={`${!isNaN(Number(year))
                ? `${archivoBlack.className} text-[24px]`
                : "text-lg md:text-2xl"
                }`}
            >
              {year}
            </span>          </div>
          {/* <div
  className={`bg-gradient-to-r from-[#72253e] to-[#7a2f5a] text-white font-bold px-10 py-2 rounded-full w-[200px] text-center 
    ${!isNaN(Number(year)) ? `${archivoBlack.className} text-[48px]` : "text-lg md:text-2xl font-urdu"}`}
>
  <span className="mx-1">{monthName}</span>
  <span>{year}</span>
</div> */}


          <div
            dir="ltr"
            className="absolute -right-4 md:right-0 top-1/2 -translate-y-1/2 flex gap-1"
          >
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="border border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white w-8 h-8 rounded-full flex items-center justify-center"
            >
              <FaArrowLeft size={14} />
            </button>

            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="border border-[#72253e] text-[#72253e] hover:bg-[#7a2f5a] hover:text-white w-8 h-8 rounded-full flex items-center justify-center"
            >
              <FaArrowRight size={14} />
            </button>
          </div>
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
        slidesPerView={2}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          const totalSlides =
            swiper.slides.length - swiper.params.slidesPerView;
          const current = swiper.activeIndex;
          const percent = (current / totalSlides) * 100;
          setProgress(Math.min(percent, 100));
        }}
        breakpoints={{
              320: { slidesPerView: 1 },   // mobile → 1 slide (andar 2x2 = 4 cards)
          640: { slidesPerView: 1.1 },
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 1 },
          1280: { slidesPerView: 1 },
        }}
        className="w-full flex flex-col"
      >
        {groupedCards.map((group, index) => (
          // <SwiperSlide key={index}>
          //   <div dir="rtl" className="grid grid-cols-2 w-full mdw-[1050px] sm:grid-cols-4 gap-7">
          //     {group.map((card, i) => (
          //       <a
          //         key={i}
          //         href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.pdfLink}`}
          //         target="_blank"
          //         rel="noopener noreferrer"
          //         className="block"
          //       >
          //         <div className="bg-white rounded-xl mt-2 mb-4 shadow hover:shadow-md transition duration-200 flex items-center px-3 py-3 gap-3">
          //           {/* Image left side */}
          //           <div className="w-[70px] h-[70px] md:w-[80px] md:h-[80px] flex-shrink-0">
          //             <img
          //               src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.image}`}
          //               alt={card.name}
          //               className="w-full h-full object-cover rounded-md"
          //             />
          //           </div>

          //           {/* Content right side */}
          //           <div dir="rtl" className="text-right flex-1">
          //             <h4 className="font-bold text-[15px] md:text-[16px] mb-1">
          //               {card.name}
          //             </h4>
          //             <p className="text-sm line-clamp-2">{card.description}</p>
          //           </div>
          //         </div>
          //       </a>
          //     ))}
          //   </div>
          // </SwiperSlide>
          <SwiperSlide key={index}>
 <div
        dir="rtl"
        className="grid 
          grid-cols-2 gap-4       /* default: 2 cols (mobile) */
          sm:grid-cols-2 sm:gap-5 /* tablet bhi 2 cols */
          md:grid-cols-4 md:gap-6 /* desktop: 4 cols */
        "
      >              {group.map((card, i) => (
                <a
                  key={i}
                  href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.pdfLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="bg-white rounded-xl mt-2 mb-4 shadow hover:shadow-md transition duration-200 flex items-center px-3 py-3 gap-3">
                    {/* Image left side */}
                    <div className="w-[70px] h-[70px] md:w-[80px] md:h-[80px] flex-shrink-0">
                      <img
                        src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${card.image}`}
                        alt={card.name}
                        className="w-full h-full object-cover rounded-md"
                      />
                    </div>

                    {/* Content right side */}
                    <div dir="rtl" className="text-right flex-1">
                      <h4 className="font-bold text-[15px] md:text-[16px] mb-1">
                        {card.name}
                      </h4>
                      <p className="text-sm line-clamp-2">{card.description}</p>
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
