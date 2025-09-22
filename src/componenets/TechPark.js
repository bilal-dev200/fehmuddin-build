"use client";

export default function TechPark() {
  return (
    <div className="w-full px-2 md:px-0 md:w-[830px] mx-auto -mt-4">
      {/* Top Section with Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full h-full">
        {/* Left column */}
        <div className="w-full flex flex-col gap-3">
          <img
            src="/banner.png"
            alt="Banner"
            className="rounded-lg w-full h-40 md:h-1/2 object-cover"
          />
          <div className="grid grid-cols-2 gap-2 w-full">
            <img
              src="/building1.png"
              alt="Building 1"
              className="rounded-lg w-full h-32 md:h-full object-cover"
            />
            <img
              src="/building2.png"
              alt="Building 2"
              className="rounded-lg w-full h-32 md:h-full object-cover"
            />
          </div>
        </div>

        {/* Center main image */}
        <div className="col-span-1 h-full">
          <img
            src="/building.png"
            alt="Main Building"
            className="rounded-lg w-full h-48 md:h-full object-cover"
          />
        </div>

        {/* Right column - Videos */}
        <div className="flex flex-col gap-3">
          <iframe
            className="rounded-lg w-full h-32 md:h-40"
            src="https://www.youtube.com/embed/VIDEO_ID_1"
            title="Baitussalam Documentary 1"
            frameBorder="0"
            allowFullScreen
          ></iframe>
          <iframe
            className="rounded-lg w-full h-32 md:h-40"
            src="https://www.youtube.com/embed/VIDEO_ID_2"
            title="Baitussalam Documentary 2"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="w-full mt-4">
        <img
          src="/Tech.png"
          alt="Tech Park"
          className="w-full h-20 md:h-[100px] object-cover rounded-lg"
        />
      </div>
    </div>
  );
}
