"use client";
import { categoriesApi } from "@/lib/api/category";
import DawatEFikrSwiper from "@/componenets/DawatEFikrSection";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CountrySection from "@/componenets/CountrySection";
import Loader from "@/componenets/Loader";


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