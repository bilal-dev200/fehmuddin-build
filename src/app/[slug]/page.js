"use client";
import { categoriesApi } from "@/lib/api/category";
import DawatEFikrSwiper from "@/componenets/DawatEFikrSection";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CountrySection from "@/componenets/CountrySection";
import Loader from "@/componenets/Loader";
// import { useEffect, useState } from "react";
// import { categoriesApi } from "@/lib/api/category";
// export const metadata = {
//   title: "دعوتِ فکر",
// };

// const Loader = () => {
//   return (
//     <div className="flex justify-center items-center h-[300px]">
//       <div className="w-12 h-12 border-4 border-[#8E2C62] border-t-transparent rounded-full animate-spin"></div>
//     </div>
//   );
// };

const DawatEFikr = ({ params }) => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id"); 
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(false); 

  const [categoryData, setCategoryData] = useState(null);
  useEffect(() => {
    if (id) {
            setLoading(true); 

      categoriesApi.getCategoriesById(id).then((res) => {
        console.log("Category Data by ID:", res.data);
        console.log("Direct Subcategories:", res.data.subcategories);
        setSubCategories(res.data?.subcategories || []);
                setLoading(false); 

      });
    }
  }, [id]);

  useEffect(() => {
    console.log("Updated Subcategories:", subCategories);
  }, [subCategories]);

  return (

    // <div className="mt-[150px] mb-[150px]" >
    //    {subCategories.length > 0 ? (
    //     subCategories.map((sub, index) =>
    //       index % 2 === 0 ? (
    //          <DawatEFikrSwiper key={index} sub={sub} />
    //       ) : (
    //       <CountrySection key={index} sub={sub} />
    //       )
    //     )
    //   ) : (
    //     <p className="text-center">No Subcategories found</p>
    //   )}
    // </div>
    <div className="mt-14 mb-[150px]">
      {loading ? (
        <Loader />
      ) : subCategories.length > 0 ? (
        subCategories.map((sub, index) =>
          index % 2 === 0 ? (
            <DawatEFikrSwiper key={index} sub={sub} />
          ) : (
            <CountrySection key={index} sub={sub} />
          )
        )
      ) : (
        <p className="text-center">No Subcategories found</p>
      )}
    </div>
  );
};

export default DawatEFikr;