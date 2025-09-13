import DawatEFikrSwiper from "@/src/componenets/DawatEFikrSection";

export const metadata = {
  title: "دعوتِ فکر",
};

const DawatEFikr = ({ params }) => {
    const { slug } = params;

  return (
  
      <div className="mt-[150px] mb-[150px]" >
    <DawatEFikrSwiper/>
    </div>
  );
};

export default DawatEFikr;