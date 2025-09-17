import React from 'react'

const HomeCardLayout = ({ books = [], title }) => {
    const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    return (
        <div>
            <div className="flex justify-end mr-23 sm:-mr-10 md:mr-25 lg:-mr-3">

                <h2 className="bg-gradient-to-r from-[#8E2C62] to-[#5D1F42] text-white px-18 py-3 rounded-l-full text-2xl font-bold inline-block whitespace-nowrap">
                    {title}   {/* 👈 API ki key show hogi */}
                </h2>
            </div>
            <a
                dir="rtl"
                href={`${BASE_URL}${card.pdfLink}`}
                target="_blank"
                rel="noopener noreferrer"
            >
                <div
                    dir="rtl"
                    className="bg-white rounded-xl mt-10 mb-20 shadow hover:shadow-md transition duration-300 h-[300px] flex flex-col"
                >
                    <img
                        src={`${BASE_URL}${card.image}`}
                        alt={card.name}
                        className="w-full h-[220px] object-cover rounded-t-xl"
                    />
                    <div className="p-3 text-right text-[12px] text-black flex-1 flex flex-col">
                        <h4 className="font-bold mb-1 line-clamp-1">{card.name}</h4>
                        <p className="text-[12px] line-clamp-3">{card.description}</p>
                    </div>
                </div>
            </a>
        </div>
    )
}

export default HomeCardLayout