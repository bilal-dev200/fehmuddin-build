
"use client";
import Hijab from "@/componenets/Hijab ";
import HomeCardLayout from "@/componenets/HomeCardLayout";
import Loader from "@/componenets/Loader";
import NewTahririn from "@/componenets/NewTahririn";
import KhasoosiTahriren from "@/componenets/Special";
import TechPark from "@/componenets/TechPark";
import { categoriesApi } from "@/lib/api/category";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false); // 👈 loader state

  useEffect(() => {
    setLoading(true); // 👈 loader on

    categoriesApi
      .BooksFilterByTag()
      .then((res) => {
        console.log("Books Filter By Tag Response:", res.data);
        setData(res.data);
        setLoading(false); // 👈 loader off

      })
      .catch((err) => {
        console.error("Error fetching books:", err);
        setLoading(false); // 👈 loader off on error also

      });
  }, []);

  const componentMap = {
    "خصوصی تحریریں": KhasoosiTahriren,
    "گلشن تبسم": KhasoosiTahriren,
    "بزم ادب": KhasoosiTahriren,
    "جام صحت": KhasoosiTahriren,
    "چمکتے تارے": KhasoosiTahriren,
    "سیر و تفریح": KhasoosiTahriren,
    "فن پارے": KhasoosiTahriren,
    "نئی تحریریں": NewTahririn,
    "حجاب و حیا": Hijab,
    "نئی سوچ نیا سفر": HomeCardLayout,
    "قدرتی آفات": NewTahririn,
    // History: Hijab,
    // Science: NewTahririn,
    // Tech: TechPark,
  };

  const layoutMap = {
    left: ["خصوصی تحریریں", "گلشن تبسم", "بزم ادب", "جام صحت", "چمکتے تارے", "سیر و تفریح", "فن پارے"],
    right: ["نئی تحریریں", "حجاب و حیا", "نئی سوچ نیا سفر", "قدرتی آفات", "History", "Science", "Tech"], // ye keys right column mai
  };

  return (

    <div className="container mx-auto px-4 py-8 p-24">
      {loading ? ( // 👈 loader show
        <Loader />
      ) : (
        // <div className="flex flex-col lg:flex-row gap-4">
        //   <div className="w-full lg:w-2/5">
        //     {layoutMap.left.map((key, index) => {
        //       const Component = componentMap[key];
        //       return (
        //         Component &&
        //         data[key] && (
        //           <Component key={index} books={data[key]} title={key} />
        //         )
        //       );
        //     })}
        //   </div>

        //   <div className="w-full lg:w-3/5">
        //     {layoutMap.right.map((key, index) => {
        //       const Component = componentMap[key];
        //       return (
        //         Component &&
        //         data[key] && (
        //           <Component key={index} books={data[key]} title={key} />
        //         )
        //       );
        //     })}
        //     <TechPark />
        //   </div>
        // </div>
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left Column */}
          <div className="w-full lg:w-2/5 order-2 lg:order-1">
            {layoutMap.left.map((key, index) => {
              const Component = componentMap[key];
              return (
                Component &&
                data[key] && (
                  <Component key={index} books={data[key]} title={key} />
                )
              );
            })}
              <div className="lg:hidden">
            <TechPark />
          </div>
          </div>

          <div className="  order-1 lg:order-2">
    <div className="lg:w-[800px] lg:ml-20">

            {layoutMap.right.map((key, index) => {
              const Component = componentMap[key];
              return (
                Component &&
                data[key] && (
                  <Component key={index} books={data[key]} title={key} />
                )
              );  
            })}
            </div>
            {/* <TechPark /> */}
              <div className="md:hidden w-full  lg:block lg:w-full">
            <TechPark />
          </div>
          </div>
        </div>

      )}

    </div>

  );
}

