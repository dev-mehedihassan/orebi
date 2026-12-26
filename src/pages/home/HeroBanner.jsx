import React, { useState } from "react";
import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaTruck, FaUndo } from "react-icons/fa";
import "swiper/css";
import Container from "../../components/common/Container";
import Image from "../../components/ui/Image";
import heroBannerImg from "../../assets/images/hero-banner.jpg";

const slides = [
  { id: 1, image: heroBannerImg, alt: "Final Offer Headphones" },
  { id: 2, image: heroBannerImg, alt: "Final Offer Headphones" },
  { id: 3, image: heroBannerImg, alt: "Final Offer Headphones" },
  { id: 4, image: heroBannerImg, alt: "Final Offer Headphones" },
  { id: 5, image: heroBannerImg, alt: "Final Offer Headphones" },
];

const HeroBanner = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="bg-surface font-dm-sans">
      <div className="relative">
        <Swiper
          slidesPerView={1}
          loop
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="h-149.25 overflow-hidden bg-surface">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <Container>
          <div className="pointer-events-none absolute inset-y-0 z-20 flex items-center">
            <div className="pointer-events-auto flex items-center gap-4">
              <span className="w-5 text-[11px] font-medium text-primary">
                0{activeIndex + 1}
              </span>
              <div className="flex flex-col">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => swiperInstance?.slideToLoop(index)}
                    className={`w-0.5 cursor-pointer transition-all ${
                      index === activeIndex
                        ? "h-8 bg-primary"
                        : "h-6 bg-border hover:bg-gray2"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>
      <div className="border-b border-border bg-white py-6">
        <Container>
          <div className="flex items-center justify-between text-sm text-gray2">
            <div className="flex items-center gap-3">
              <span className="text-base font-bold leading-none text-primary">
                2
              </span>
              <span>Two years warranty</span>
            </div>

            <div className="flex items-center gap-3">
              <FaTruck className="text-base text-primary" />
              <span>Free shipping</span>
            </div>

            <Link
              to="/returns"
              className="flex items-center gap-3 transition-colors hover:text-primary"
            >
              <FaUndo className="text-sm text-primary" />
              <span>Return policy in 30 days</span>
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default HeroBanner;
