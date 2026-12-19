import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "swiper/css";
import Container from "../../components/common/Container";
import Heading from "../../components/ui/Heading";
import ProductCard from "../../components/common/ProductCard";

const NewArrivals = ({ title, products = [] }) => {
  return (
    <section className="bg-surface font-dm-sans pt-32 pb-26.5">
      <Container>
        <Heading
          variant="h2"
          text={title}
          className="text-[39px] font-bold text-primary"
        />
        <div className="relative mt-12">
          <button
            type="button"
            className="prev absolute left-0 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#979797]/60 text-white transition-all hover:bg-primary"
          >
            <FaArrowLeft className="text-base" />
          </button>
          <button
            type="button"
            className="next absolute right-0 top-1/2 z-20 flex h-16 w-16 translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#979797]/60 text-white transition-all hover:bg-primary"
          >
            <FaArrowRight className="text-base" />
          </button>
          <Swiper
            modules={[Navigation]}
            slidesPerView={4}
            spaceBetween={40}
            loop={true}
            navigation={{
              prevEl: ".prev",
              nextEl: ".next",
            }}
            className="new-arrivals-swiper"
          >
            {products.map((item, index) => (
              <SwiperSlide key={item.id ?? index}>
                <ProductCard
                  title={item.title}
                  price={item.price}
                  color={item.color}
                  image={item.image}
                  isNew={item.isNew}
                  discount={item.discount}
                />
              </SwiperSlide>
            ))}
            {products.map((item, index) => (
              <SwiperSlide key={item.id ?? index}>
                <ProductCard
                  title={item.title}
                  price={item.price}
                  color={item.color}
                  image={item.image}
                  isNew={item.isNew}
                  discount={item.discount}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

export default NewArrivals;
