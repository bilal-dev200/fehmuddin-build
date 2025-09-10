import Image from "next/image";

import NewTahririn from "@/src/componenets/NewTahririn";
import KhasoosiTahriren from "@/src/componenets/Special";


export default function Home() {
  return (
<>
   <div className="mx-auto px-4 py-8">
  <div className="flex flex-col lg:flex-row gap-4">
    {/* Column 1 */}
    <div className="w-full lg:w-2/5">
      <KhasoosiTahriren/>
    </div>

    {/* Column 2 */}
    <div className="w-full lg:w-3/5">
      <NewTahririn/>
    </div>
  </div>
</div>


  




</>
  );
}
