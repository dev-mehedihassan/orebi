import React from "react";
import { Link } from "react-router";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Image from "../../components/ui/Image";
import Heading from "../../components/ui/Heading";
import Paragraph from "../../components/ui/Paragraph";
import Button from "../../components/ui/Button";
import clockImg from "../../assets/images/new-arrival-1.jpg";
import basketImg from "../../assets/images/about-basket.jpg";

const AboutIndex = () => {
  return (
    <>
      <BreadCrumb title="About" routeName="About" />
      <section className="bg-surface font-dm-sans pb-24">
        <Container>
          <div className="grid grid-cols-2 gap-10 mb-20">
            <div className="relative flex flex-col items-center justify-center bg-[#F5F5F5] h-[550px] px-8 py-12">
              <div className="flex-1 flex items-center justify-center w-full">
                <Image
                  src={clockImg}
                  alt="Our Brands Clock"
                  className="max-h-[300px] object-cover"
                />
              </div>
              <Link to="/brands">
                <Button>
                  Our Brands
                </Button>
              </Link>
            </div>
            <div className="relative flex flex-col items-center justify-center bg-[#F5F5F5] h-[550px] px-8 py-12">
              <div className="flex-1 flex items-center justify-center w-full">
                <Image
                  src={basketImg}
                  alt="Our Stores Basket"
                  className="max-h-[300px] object-cover"
                />
              </div>
              <Link to="/stores">
                <Button>
                  Our Stores
                </Button>
              </Link>
            </div>
          </div>
          <div className="mb-20">
            <p className="text-[34px] font-normal text-primary leading-[50px] max-w-[1300px]">
              Orebi is one of the world’s leading ecommerce brands and is internationally recognized for celebrating the essence of classic Worldwide cool looking style.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-10">
            <div>
              <Heading
                variant="h3"
                text="Our Vision"
                className="text-xl mb-3"
              />
              <Paragraph
                text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
              />
            </div>
            <div>
              <Heading
                variant="h3"
                text="Our Story"
                className="text-xl mb-3"
              />
              <Paragraph
                text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic."
              />
            </div>
            <div>
              <Heading
                variant="h3"
                text="Our Brands"
                className="text-xl mb-3"
              />
              <Paragraph
                text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type."
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default AboutIndex;
