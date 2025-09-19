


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
      <div className="flex justify-end mr-10 sm:-mr-10 md:mr-25 lg:-mr-3">
        <h2 className="bg-gradient-to-r from-[#8E2C62] to-[#5D1F42] text-white px-18 py-3 rounded-l-full text-2xl font-bold inline-block whitespace-nowrap">
          {title}               </h2>
      </div>

      {/* Cards */}
      <div dir="rtl" className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 -ml-2 gap-10">
        {books.map((post, i) => (
          <a
            key={i}
            href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${post.pdfLink}`}

            dir="ltr"
            className="bg-white shadow-xl rounded-xl mt-4 w-full mb-6   md:w-[250px] transition duration-200 flex flex-row items-center justify-between px-3 py-2"
          >
             {/* <a
              href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${post.pdfLink}`}
              target="_blank"
              rel="noopener noreferrer"
              className="md:w-[200px] w-full p-1 h-[250px] rounded-xl shadow-xl flex flex-col"
            > */}
            <div className="w-[80px] h-[92px] flex-shrink-0 ml-2 order-2">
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
