"use client";
import { categoriesApi } from "@/lib/api/category";
import DawatEFikrSwiper from "@/componenets/DawatEFikrSection";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CountrySection from "@/componenets/CountrySection";
// import { useEffect, useState } from "react";
// import { categoriesApi } from "@/lib/api/category";
// export const metadata = {
//   title: "دعوتِ فکر",
// };

const DawatEFikr = ({ params }) => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id"); // 👈 id mil gayi
  const [subCategories, setSubCategories] = useState([]);

  const [categoryData, setCategoryData] = useState(null);
  useEffect(() => {
    if (id) {
      categoriesApi.getCategoriesById(id).then((res) => {
        console.log("Category Data by ID:", res.data);
        console.log("Direct Subcategories:", res.data.subcategories); // 👈 direct array check
        setSubCategories(res.data?.subcategories || []);
      });
    }
  }, [id]);

  useEffect(() => {
    console.log("Updated Subcategories:", subCategories);
  }, [subCategories]);

  return (

    <div className="mt-[150px] mb-[150px]" >
       {subCategories.length > 0 ? (
        subCategories.map((sub, index) =>
          index % 2 === 0 ? (
             <DawatEFikrSwiper key={index} sub={sub} />
            // <CountrySection key={index} sub={sub} />
          ) : (
            // <DawatEFikrSwiper key={index} sub={sub} />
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