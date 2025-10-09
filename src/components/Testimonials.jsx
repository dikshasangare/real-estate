// src/components/Testimonials.jsx
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css"; // minimal core CSS for layout (only this import)

const testimonials = [
  {
    name: "Jane D",
    title: "CEO",
    image: "https://pagedone.io/asset/uploads/1696229969.png",
    text: "Pagedone is simply the best tool of investment in the market right now.",
  },
  {
    name: "Harsh P.",
    title: "Product Designer",
    image: "https://pagedone.io/asset/uploads/1696229994.png",
    text: "I was hesitant to try pagedone at first, but I'm so glad I did - it's exceeded all of my expectations.",
  },
  {
    name: "Alex K.",
    title: "Design Lead",
    image: "https://pagedone.io/asset/uploads/1696230027.png",
    text: "Pagedone stands out as the most user-friendly and effective solution I've ever used.",
  },
  {
    name: "Priya S.",
    title: "Home Buyer",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=200",
    text: "They understood exactly what I wanted and helped me find the perfect home within my budget.",
  },
  {
    name: "Rohit M.",
    title: "Client",
    image:
      "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&q=80&w=200",
    text: "Exceptional service! The team made the buying process transparent, quick, and stress-free.",
  },
  {
    name: "Shweta S.",
    title: "Investor",
    image:
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&q=80&w=200",
    text: "Finding my dream home was effortless with their dedicated support. Every detail was handled professionally!",
  },
];

const StarRow = ({ active }) => {
  const colorClass = active ? "text-red-600" : "text-amber-400";
  return (
    <div className={`flex items-center gap-1 ${colorClass}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4"
          viewBox="0 0 18 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.10326 1.31699C8.47008 0.57374 9.52992 0.57374 9.89674 1.31699L11.7063 4.98347C11.8519 5.27862 12.1335 5.48319 12.4592 5.53051L16.5054 6.11846C17.3256 6.23765 17.6531 7.24562 17.0596 7.82416L14.1318 10.6781C13.8961 10.9079 13.7885 11.2389 13.8442 11.5632L14.5353 15.5931C14.6754 16.41 13.818 17.033 13.0844 16.6473L9.46534 14.7446C9.17402 14.5915 8.82598 14.5915 8.53466 14.7446L4.91562 16.6473C4.18199 17.033 3.32456 16.41 3.46467 15.5931L4.15585 11.5632C4.21148 11.2389 4.10393 10.9079 3.86825 10.6781L0.940384 7.82416C0.346867 7.24562 0.674378 6.23765 1.4946 6.11846L5.54081 5.53051C5.86652 5.48319 6.14808 5.27862 6.29374 4.98347L8.10326 1.31699Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
};

export default function Testimonials() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMouseEnter = () => {
    swiperRef.current?.autoplay?.stop();
  };
  const handleMouseLeave = () => {
    swiperRef.current?.autoplay?.start();
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header and controls */}
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-red-700 mb-3 sm:mb-4">
              Testimonials
            </h2>
            <hr className="w-14 border-2 text-red-600 ml-1" />
          </div>
          <div className="flex items-center gap-4">
            <button
              aria-label="Previous slide"
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-red-600 group hover:bg-red-600 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="w-6 h-6 text-red-600 group-hover:text-white"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18"
                />
              </svg>
            </button>

            <button
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-red-600 group hover:bg-red-600 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="w-6 h-6 text-red-600 group-hover:text-white"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Swiper */}
        <div
          className="mt-16"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Swiper
            modules={[Autoplay]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            centeredSlides={true}
            spaceBetween={28}
            slidesPerView={3}
            breakpoints={{
              0: { slidesPerView: 1, centeredSlides: false, spaceBetween: 20 },
              768: { slidesPerView: 2, centeredSlides: true, spaceBetween: 28 },
              1024: { slidesPerView: 3, spaceBetween: 32 },
            }}
            className="!py-2"
          >
            {testimonials.map((t, idx) => {
              const isActive = idx === activeIndex;
              return (
                <SwiperSlide key={idx}>
                  <article
                    className={`group bg-white border rounded-2xl p-6 h-full flex flex-col justify-between transition-all duration-300
                      ${
                        isActive
                          ? "border-red-600 shadow-xl"
                          : "border-gray-200 shadow-sm"
                      }`}
                  >
                    <div>
                      <div className="mb-5">
                        <StarRow active={isActive} />
                      </div>

                      <p className="text-gray-600 text-lg leading-relaxed mb-6 h-24 overflow-hidden">
                        {t.text}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 mt-2">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-red-50"
                      />
                      <div>
                        <h5
                          className={`font-medium ${
                            isActive ? "text-red-600" : "text-gray-900"
                          }`}
                        >
                          {t.name}
                        </h5>
                        <p className="text-sm text-gray-500">{t.title}</p>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* Custom pagination (Tailwind) */}
        <div className="flex items-center justify-center gap-3 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => swiperRef.current?.slideToLoop(i)}
              className={`w-3 h-3 rounded-full transition-transform ${
                i === activeIndex ? "bg-red-600 scale-110" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
