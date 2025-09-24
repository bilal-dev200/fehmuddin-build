// "use client";
// import { useState } from "react";

// export default function UrduMonthSelector() {
//   const years = [2023, 2024, 2025, 2026];
//   const [selectedYear, setSelectedYear] = useState(2025);
//   const [selectedMonth, setSelectedMonth] = useState("اگست");

//   const months = [
//     "جنوری",
//     "فروری",
//     "مارچ",
//     "اپریل",
//     "مئی",
//     "جون",
//     "جولائی",
//     "اگست",
//     "ستمبر",
//     "اکتوبر",
//     "نومبر",
//     "دسمبر",
//   ];

//   return (
//     <div className="flex flex-col gap-4 items-end w-full">
//       {/* Year Dropdown */}
//       <select
//         className="px-10 py-2 rounded-full bg-[#8E2C62] text-white font-bold"
//         value={selectedYear}
//         onChange={(e) => setSelectedYear(Number(e.target.value))}
//       >
//         {years.map((year) => (
//           <option key={year} value={year}>
//             {year}
//           </option>
//         ))}
//       </select>

//       {/* Months Buttons */}
//       <div
//         dir="rtl"
//         className="
//           grid 
//           grid-cols-3 sm:grid-cols-4 md:grid-cols-6 
//           gap-3 justify-items-center w-full
//         "
//       >
//         {months.map((month) => (
//           <button
//             key={month}
//             onClick={() => setSelectedMonth(month)}
//             className={`px-6 py-3 md:px-18 md:py-3 rounded-[20px] font-bold w-full sm:w-auto
//               ${
//                 selectedMonth === month
//                   ? "bg-[#8E2C62] text-white text-[24px]"
//                   : "bg-[#CDCDCD] text-white text-[24px]"
//               }`}
//           >
//             {month}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { Alumni_Sans_SC } from "next/font/google";
import dayjs from "dayjs";

const alumniSans = Alumni_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "600"],
});
export default function UrduMonthSelector({ onFilterChange }) {
   const months = [
    "جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون",
    "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"
  ];
  // const years = [2023, 2024, 2025, 2026];
  const [selectedYear, setSelectedYear] = useState(2025);
  // const [selectedMonth, setSelectedMonth] = useState("اگست");
  const currentMonthIndex = new Date().getMonth(); // 0 = Jan, 7 = Aug
  const currentMonth = months[currentMonthIndex];
  const [selectedMonth, setSelectedMonth] = useState();

  const currentYear = dayjs().year();
const years = Array.from({ length: 20 }, (_, i) => currentYear - i);

 

  // month ka index bhejna hoga (1-12)
  const monthIndex = (month) => months.indexOf(month) + 1;

  const handleYearChange = (e) => {
    const year = Number(e.target.value);
    setSelectedYear(year);
    onFilterChange(year, monthIndex(selectedMonth));
  };

  const handleMonthChange = (month) => {
    setSelectedMonth(month);
    onFilterChange(selectedYear, monthIndex(month));
  };

  return (
    <div className="flex flex-col gap-4 items-end mt-10 w-full">
   {/* <div className="relative inline-block md:-ml-10">
  <select
    className={`appearance-none text-4xl ${alumniSans.className}  px-10 py-2 pr-14 -ml0 rounded-full bg-[#8E2C62] text-white`}
    value={selectedYear}
    onChange={handleYearChange}
  >
    {years.map((year) => (
      <option className="mt-3" key={year} value={year}>{year}</option>
    ))}
  </select>

  <span className="absolute font-alumni inset-y-1 right-3 mt-1 text-white flex items-center pointer-events-none">
    <RiArrowDropDownLine size={40}/>
  </span>
</div> */}

 <div className="relative inline-block md:-ml-10">
        <select
          className={`appearance-none text-4xl ${alumniSans.className}  px-10 py-2 pr-14 rounded-full bg-[#8E2C62] text-white`}
          value={selectedYear}
          onChange={handleYearChange}
        >
          {years.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
        <span className="absolute inset-y-1 right-3 mt-1 text-white flex items-center pointer-events-none">
          <RiArrowDropDownLine size={40}/>
        </span>
      </div>

      <div dir="rtl" className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 justify-items-center w-full">
        {months.map((month) => (
          <button
            key={month}
            onClick={() => handleMonthChange(month)}
            className={`  px-6 py-3 md:px-18 md:py-3 rounded-[20px] font-bold w-full sm:w-auto
              ${selectedMonth === month
                ? "bg-[#8E2C62] text-white text-[24px]"
                : "bg-[#CDCDCD] text-white text-[24px]"}
            `}
          >
            {month}
          </button>
        ))}
      </div>
    </div>
  );
}
