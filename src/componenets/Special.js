import Gulshan from "@/componenets/Gulshan ";
import Literature from "@/componenets/Literature ";
import Health from "@/componenets/Health ";

import Ghomane from "@/componenets/Ghomane ";
import Fanpare from "@/componenets/Fanpare";
import Chamakte from "@/componenets/Chamakte ";


export default function KhasoosiTahriren({ books = [], title }) {
  const posts = [
    {
      date: "25-6-24",
      img: "/Rectangle 651.png",
      title: "بلا عنوان",
      desc: "تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"

    },
    {
      date: "25-6-24",
      img: "/Rectangle 654.png",
      title: "یقین کامل",
      desc: "ڈیجیٹل دنیا میں خواتین کو درپیش چیلنجز اور ان سے نمٹنے کے طریقے۔"
    },
    {
      date: "25-6-24",
      img: "/Rectangle 650.png",
      title: "دعا کی تعبیر",
      desc: "علم اور ازدواجی زندگی میں توازن پر رہنمائی۔ تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"
    },
    {
      date: "25-6-24",
      img: "/Rectangle 653.png",
      title: "فشار خون",
      desc: "قرآن و سنت کی روشنی میں خواتین کے بنیادی حقوق۔تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"
    },
    {
      date: "25-6-24",
      img: "/Rectangle 366.png",
      title: "فشار خون",
      desc: "قرآن و سنت کی روشنی میں خواتین کے بنیادی حقوق۔تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"
    },





  ];

  return (

    <div className="">
      <div className="bg-gray-100 w-95 pl-5 p-15 h-[760px] rounded-xl ">
        {/* Section Header */}
        <h2 className="text-center text-2xl font-bold text-[#5D1F42] mb-6">
{title}        </h2>

        <div className="space-y-6 w-85">
          {books.map((post, i) => (
            <div key={i} className="flex bg-white rounded-lg shadow p-3 items-start gap-4">

              {/* Text Content */}
              <div className="flex-1 text-right">
                {/* Date & Title Row */}
                <div className="flex justify-between items-center mb-1">
                  {/* Date Badge (right side now) */}
                  <div className="bg-gradient-to-r from-[#8E2C62] to-[#5D1F42] text-white px-3 py-1 rounded-[20px] h-[28px] text-xs font-semibold">
                    {post.date}
                  </div>

                  {/* Title (now on left side) */}
                  <h3 className="font-bold text-gray-800  text-[15px]">{post.name}</h3>
                </div>

                {/* Description */}
                <p className="text-gray-600 mt-2 text-sm">{post.description}</p>
              </div>

              {/* Image */}
              <img
                src={post.img}
                alt={post.title}
                className="w-24 h-20 rounded-lg object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      {/* <div className="mt-35 ">
        <Gulshan />
      </div>
      <div className="mt-30 ">
        <Literature />

      </div>
      <div className="mt-30 ">
        <Health />

      </div>
      <div className="mt-30 ">
        <Chamakte />
      </div>
      <div className="mt-30 ">
        <Ghomane />
      </div>
      <div className="mt-30 ">
        <Fanpare />
      </div> */}
    </div>


  );
}
