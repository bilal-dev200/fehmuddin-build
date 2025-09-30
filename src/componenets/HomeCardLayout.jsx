import React from 'react'

const HomeCardLayout = ({ books = [], title }) => {
    const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    return (
        <div className="">
            {/* Section Header */}
            <div className="flex w-full justify-end sm:-mr-10 md:mr-25 lg:-mr-3">
                <h2 className="bg-gradient-to-r from-[#8E2C62] to-[#5D1F42] text-white
                 px-18 py-3 rounded-l-full text-2xl mr-5 mt-10 mb-2 font-bold inline-block whitespace-nowrap">
                    {title}
                </h2>
            </div>

            {/* Cards */}
            <div dir="rtl" className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {books.slice(0, 15).map((post, i) => (
                    <a
                        href={`${BASE_URL}${post.pdfLink}`}
                        key={i}
                        className="flex flex-col items-center text-right"
                    >
                        <div className="w-full p-1 h-[310px] mr-5 rounded-xl shadow-xl flex flex-col">
                            {/* Image */}
                            <img
                                src={`${BASE_URL}${post.image}`}
                                alt={post.title}
                                className="rounded-[10px] w-[220px] h-[180px] object-cover"
                            />

                            {/* Text Content */}
                            <div className="px-2 py-2 flex-1 flex flex-col">
                                <h3 className="text-[16px] text-gray-800">{post.name}</h3>
                                <p className="text-gray-600 text-sm mt-2 font-[400] line-clamp-4">
                                    {post.description}
                                </p>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    )
}

export default HomeCardLayout
