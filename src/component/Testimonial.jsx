import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import PrebuildHeading from "./PrebuildHeading";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import "swiper/css";
import "swiper/css/navigation";
import { FaStar } from "react-icons/fa6";

const Testimonial = () => {
  return (
    <section>
      <div className="max-w-[1400px] px-10 mx-auto py-20">
        <PrebuildHeading highlight="Customers" heading="Saying" />

        <div className="py-5 flex justify-end gap-x-3">
          <button className="custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 bg-zinc-200 flex justify-center items-center hover:bg-gradient-to-b from-orange-400 to-orange-400 hover:text-white cursor-pointer">
            <IoIosArrowBack />
          </button>

          <button className="custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 bg-zinc-200 flex justify-center items-center hover:bg-gradient-to-b from-orange-400 to-orange-400 hover:text-white cursor-pointer">
            <IoIosArrowForward />
          </button>
        </div>

        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((item) => {
            return (
              <SwiperSlide className="bg-zinc-200 rounded-xl p-8">
                <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-full outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                    <img src={item.image} className="w-full h-full" />
                  </div>

                  <div>
                    <h5 className="text-xl font-bold">{item.name}</h5>
                    <p className="text-zinc-600">{item.profession}</p>
                    <span className="flex text-yellow-400 mt-3 text-xl gap-1">
                      {Array.from({ length: item.rating }, () => (
                        <FaStar />
                      ))}
                    </span>
                  </div>
                </div>

                <div className="mt-10">
                  <p className="text-zinc-600">{item.para}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonial;

const review = [
  {
    id: 1,
    name: "Emily johnson",
    profession: "Food Blogger",
    rating: 3,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis deleniti, voluptate nemo suscipit repellendus ipsum error sapiente saepe soluta delectus?",
    image: "/customer1.jpg",
  },
  {
    id: 2,
    name: "David Smith",
    profession: "Chef",
    rating: 4,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis deleniti, voluptate nemo suscipit repellendus ipsum error sapiente saepe soluta delectus?",
    image: "/customer2.jpg",
  },
  {
    id: 3,
    name: "Alya Zahra",
    profession: "Model",
    rating: 5,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis deleniti, voluptate nemo suscipit repellendus ipsum error sapiente saepe soluta delectus?",
    image: "/customer3.jpg",
  },
  {
    id: 4,
    name: "Carlos Menda",
    profession: "Fitness Coach",
    rating: 4,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis deleniti, voluptate nemo suscipit repellendus ipsum error sapiente saepe soluta delectus?",
    image: "/customer4.jpg",
  },
  {
    id: 5,
    name: "Natca Phongc",
    profession: "Nutritionist",
    rating: 5,
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis deleniti, voluptate nemo suscipit repellendus ipsum error sapiente saepe soluta delectus?",
    image: "/customer5.jpg",
  },
];
