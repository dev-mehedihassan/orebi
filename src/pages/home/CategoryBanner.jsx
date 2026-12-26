import React from "react";
import { Link } from "react-router";
import Container from "../../components/common/Container";
import Image from "../../components/ui/Image";
import phonesSaleImg from "../../assets/images/ad-1.jpg";
import electronicsSaleImg from "../../assets/images/ad-2.jpg";
import furnitureOfferImg from "../../assets/images/ad-3.jpg";

const bannerData = [
  {
    id: 1,
    img: phonesSaleImg,
    alt: "Phones Sale",
    to: "/shop",
  },
  {
    id: 2,
    img: electronicsSaleImg,
    alt: "Electronics Sale",
    to: "/shop",
  },
  {
    id: 3,
    img: furnitureOfferImg,
    alt: "Furniture Offer",
    to: "/shop",
  },
];

const CategoryBanner = () => {
  return (
    <section className="bg-surface font-dm-sans pt-24">
      <Container>
        <div className="grid grid-cols-2 grid-rows-2 gap-10">
          {bannerData.map((item, index) => (
            <div
              key={item.id}
              className={index === 0 ? "row-span-2 h-195" : "h-92.5"}
            >
              <Link to={item.to} className="block h-full w-full">
                <Image
                  src={item.img}
                  alt={item.alt}
                  className="h-full w-full object-cover"
                />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CategoryBanner;