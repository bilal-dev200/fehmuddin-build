"use client";
import DawatEFikrSwiper from "@/componenets/DawatEFikrSection";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CountrySection from "@/componenets/CountrySection";
import Loader from "@/componenets/Loader";
import useCategoryStore from "@/lib/store/categoryStore";


const DawatEFikr = ({ params }) => {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug"); 
    const { categories, fetchCategories, getCategoryBySlug } = useCategoryStore();
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (id) {
  //     setLoading(true);

  //     categoriesApi.getCategoriesById(id).then((res) => {
  //       console.log("Category Data by ID:", res.data);
  //       console.log("Direct Subcategories:", res.data.subcategories);
  //       setSubCategories(res.data?.subcategories || []);
  //       setLoading(false);

  //     });
  //   }
  // }, [id]);
useEffect(() => {
    if (categories.length === 0) {
      fetchCategories().then(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [categories, fetchCategories]);

  useEffect(() => {
    if (!loading && slug) {
      const category = getCategoryBySlug(slug);
      if (category) {
        setSubCategories(category.subcategories || []);
      }
    }
  }, [slug, loading, categories, getCategoryBySlug]);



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