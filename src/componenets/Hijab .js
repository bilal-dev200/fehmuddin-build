


export default function Hijab({ books = [], title }) {
  const posts = [
    {
      img: "/Rectangle 650.png",
      title: "دعا کی تعبیر",
      desc: "علم اور ازدواجی زندگی میں توازن پر رہنمائی۔"

    },
    {
      img: "/Rectangle 650.png",
      title: "دعا کی تعبیر",
      desc: "علم اور ازدواجی زندگی میں توازن پر رہنمائی۔"
    },
    {
      img: "/Rectangle 651.png",
      title: "بلا عنوان",
      desc: "تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"

    },
    {
      img: "/Rectangle 653.png",
      title: "فشار خون",
      desc: "قرآن و سنت کی روشنی میں خواتین کے بنیادی حقوق۔تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"
    },
    {
      img: "/Rectangle 653.png",
      title: "فشار خون",
      desc: "قرآن و سنت کی روشنی میں خواتین کے بنیادی حقوق۔تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"
    },
    {
      img: "/Rectangle 654.png",
      title: "یقین کامل",
      desc: "ڈیجیٹل دنیا میں خواتین کو درپیش چیلنجز اور ان سے نمٹنے کے طریقے۔"
    },
    {
      img: "/Rectangle 654.png",
      title: "یقین کامل",
      desc: "ڈیجیٹل دنیا میں خواتین کو درپیش چیلنجز اور ان سے نمٹنے کے طریقے۔"
    },
    {
      img: "/Rectangle 650.png",
      title: "دعا کی تعبیر",
      desc: "علم اور ازدواجی زندگی میں توازن پر رہنمائی۔"
    },
    {
      img: "/Rectangle 651.png",
      title: "بلا عنوان",
      desc: "تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"

    },
    {
      img: "/Rectangle 651.png",
      title: "بلا عنوان",
      desc: "تعلیم سے متعلق خواتین میں بیداری اور ترقی کی راہیں۔"

    },
    {
      img: "/Rectangle 650.png",
      title: "دعا کی تعبیر",
      desc: "علم اور ازدواجی زندگی میں توازن پر رہنمائی۔"
    },
    {
      img: "/Rectangle 654.png",
      title: "یقین کامل",
      desc: "ڈیجیٹل دنیا میں خواتین کو درپیش چیلنجز اور ان سے نمٹنے کے طریقے۔"
    },

  ];

  return (
    <div className="-mt-10">
      {/* Section Header */}
      <div className="flex w-full justify-end sm:-mr-10 md:mr-25 lg:-mr-3">
        <h2 className="bg-gradient-to-r from-[#8E2C62] to-[#5D1F42] text-white
                 px-18 py-3 rounded-l-full text- mr-5 font-bold inline-block whitespace-nowrap">
          {title}
        </h2>
      </div>


      {/* Cards */}
      <div
        dir="rtl"
        className="w-auto mt-6  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:w-full md:w-[790px] md:px-10 lg:p-0 lg:grid-cols-3 
  gap-x-14 -gap-y-3
    [@media(min-width:1026px)_and_(max-width:1279px)]:grid-cols-2 

"
      >
        {books.map((post, i) => (
          <a
            key={i}
            href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${post.pdfLink}`}
            dir="ltr"
            className="bg-white shadow-xl rounded-xl mt-4 mr-4 w-full mb-6 md:w-[250px] transition duration-200 flex flex-row items-center justify-between px-3 py-2"
          >
            <div className="w-[80px] h-[92px] flex-shrink-0 ml-2  order-2">
              <img
                src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${post.image}`}
                alt={post.title}
                className="w-full h-full object-cover rounded-md"
              />
            </div>

            <div className="text-right pr-2 flex-1 order-1">
              <h4 className="font-medium text-[16px] mb-1">{post.name}</h4>
              <p className="text-sm">{post.description}</p>
            </div>
          </a>
        ))}
      </div>

    </div>



  );
}
