"use client";

export default function TechPark() {
  return (
    <div className="py-15 flex flex-col gap-3">
      {/* Top Section with Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 w-full h-full">
        {/* Left column */}
        <div className="w-full h-full flex flex-col gap-3">
          <img
            src="/banner.png"
            alt="Banner"
            className="rounded-lg w-full h-1/2  object-cover"
          />
          <div className="grid grid-cols-2 gap-2 w-full h-1/2">
            <img
              src="/building1.png"
              alt="Building 1"
              className="rounded-lg w-full h-full object-cover"
            />
            <img
              src="/building2.png"
              alt="Building 2"
              className="rounded-lg w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Center main image */}
        <div className="space-y-2 col-span-1 md:col-span-1 h-full">
          <img
            src="/building.png"
            alt="Main Building"
            className="rounded-lg w-full max-w-[800px] h-full object-cover"
          />
        </div>

        {/* Right column - Videos */}
        <div className="space-y-4">
          <div>
            <iframe
              className="rounded-lg w-full h-20 md:h-28"
              src="https://www.youtube.com/embed/VIDEO_ID_1"
              title="Baitussalam Documentary 1"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
          <div>
            <iframe
              className="rounded-lg w-full h-20 md:h-28"
              src="https://www.youtube.com/embed/VIDEO_ID_2"
              title="Baitussalam Documentary 2"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="flexjustify-center">
        <img
          src="/Tech.png"
          alt="Tech Park"
          className="w-full max-w-[900px] h-[100px] object-contain"
        />
      </div>
    </div>
  );
}
