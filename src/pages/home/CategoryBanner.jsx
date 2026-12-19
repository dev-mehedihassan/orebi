import React from "react";
import { Link } from "react-router";
import Container from "../../components/common/Container";
import Image from "../../components/ui/Image";
import phonesSaleImg from "../../assets/images/ad-1.jpg";
import electronicsSaleImg from "../../assets/images/ad-2.jpg";
import furnitureOfferImg from "../../assets/images/ad-3.jpg";

const CategoryBanner = () => {
  return (
    <section className="bg-surface font-dm-sans pt-24">
      <Container>
        <div className="grid grid-cols-2 gap-10">
          <div className="h-195">
            <Link to="/shop" className="block w-full h-full">
              <Image
                src={phonesSaleImg}
                alt="Phones Sale"
                className="h-full w-full object-cover"
              />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-10">
            <div className="h-92.5">
              <Link to="/shop" className="block w-full h-full">
                <Image
                  src={electronicsSaleImg}
                  alt="Electronics Sale"
                  className="h-full w-full object-cover"
                />
              </Link>
            </div>
            <div className="h-92.5">
              <Link to="/shop" className="block w-full h-full">
                <Image
                  src={furnitureOfferImg}
                  alt="Furniture Offer"
                  className="h-full w-full object-cover"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CategoryBanner;
