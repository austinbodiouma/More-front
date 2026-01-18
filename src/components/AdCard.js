const AdCard = ({ ad }) => {
    return (
        <article className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col w-full transition hover:shadow-lg hover:scale-[1.01] duration-300 min-h-[420px]">
            {/* IMAGE */}
            <a className="relative w-full h-48 block" href={`/business/${ad.title}?businessID=${ad.id}`}>
                <img 
                    src={ad.image} 
                    alt={`${ad.title} Image`}
                    className="w-full h-full object-cover"
                />

                {/* Rating Badge */}
                <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 shadow-sm">
                    <div className="flex items-center gap-[2px]">
                        {[...Array(5)].map((_, i) => (
                            <svg 
                                key={i}
                                stroke="currentColor" 
                                fill="currentColor" 
                                strokeWidth="0" 
                                viewBox="0 0 576 512" 
                                className="text-gray-300 text-sm" 
                                height="1em" 
                                width="1em" 
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M528.1 171.5L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6zM388.6 312.3l23.7 138.4L288 385.4l-124.3 65.3 23.7-138.4-100.6-98 139-20.2 62.2-126 62.2 126 139 20.2-100.6 98z"></path>
                            </svg>
                        ))}
                    </div>
                </div>

                {/* Top Badge */}
                {ad.featured && (
                    <span className="hidden md:block absolute top-2 right-2 bg-[#f65016] text-white text-xs font-medium px-2 py-1 rounded-full">Top</span>
                )}
            </a>

            {/* CONTENT */}
            <div className="flex flex-col flex-1 p-4">
                <a href={`/business/${ad.title}?businessID=${ad.id}`}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate hover:underline">{ad.title}</h3>
                </a>

                <div className="text-sm text-gray-600 mb-2 min-h-[30px] flex flex-col justify-between">
                    <p className="line-clamp-2 flex-grow">{ad.description}</p>
                </div>

                <div className="text-xs text-gray-500 space-y-1 mb-4">
                    <p className="truncate flex items-center gap-1">
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 384 512" className="text-[#F65016] text-sm" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                            <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path>
                        </svg>
                        {ad.location}
                    </p>
                    <p className="flex items-center gap-1">
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" className="text-[#F65016] text-sm" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                            <path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"></path>
                        </svg>
                        0.0
                    </p>
                </div>

                <div className="mt-auto">
                    <button className="ad-card-btn">
                        Explore
                    </button>
                </div>
            </div>
        </article>
    );
};

export default AdCard;
