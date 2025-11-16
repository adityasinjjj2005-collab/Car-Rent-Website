import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  {
    id: 1,
    name: "Amit Sharma",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    review:
      "Amazing car rental service! The vehicle was clean and the process was smooth. Highly recommended.",
  },
  {
    id: 2,
    name: "Priya Patel",
    image: "https://i.pravatar.cc/150?img=32",
    rating: 4,
    review:
      "Great experience overall! Loved the car and customer support was very responsive.",
  },
  {
    id: 3,
    name: "Rohit Verma",
    image: "https://i.pravatar.cc/150?img=22",
    rating: 5,
    review:
      "One of the best car rental websites! Affordable prices and premium car options.",
  },
  {
    id: 4,
    name: "Neha Gupta",
    image: "https://i.pravatar.cc/150?img=45",
    rating: 5,
    review:
      "Super fast booking and excellent service. Will definitely rent again.",
  },
];

const Reviews = () => {
  return (
    <section className="py-12 bg-gray-100 px-5">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-3xl font-bold mb-8">
          What Our Customers Say
        </h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 2500 }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <div className="text-yellow-500 text-sm">
                      {"⭐".repeat(item.rating)}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm">{item.review}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Reviews;
