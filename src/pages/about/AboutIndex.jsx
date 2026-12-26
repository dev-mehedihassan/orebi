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

const aboutBanners = [
  {
    id: 1,
    img: clockImg,
    alt: "Our Brands Clock",
    buttonText: "Our Brands",
    to: "/brands",
  },
  {
    id: 2,
    img: basketImg,
    alt: "Our Stores Basket",
    buttonText: "Our Stores",
    to: "/stores",
  },
];

const aboutSections = [
  {
    id: 1,
    title: "Our Vision",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    id: 2,
    title: "Our Story",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic.",
  },
  {
    id: 3,
    title: "Our Brands",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.",
  },
];

const AboutIndex = () => {
  return (
    <section className="bg-surface font-dm-sans pb-35">
      <BreadCrumb title="About" routeName="About" />
      <Container>
        <div className="grid grid-cols-2 gap-10">
          {aboutBanners.map((item) => (
            <div key={item.id} className="relative">
              <Image
                src={item.img}
                alt={item.alt}
                className="h-full w-full object-cover"
              />
              <Link
                to={item.to}
                className="absolute bottom-15.5 left-1/2 -translate-x-1/2"
              >
                <Button className="w-70">
                  {item.buttonText}
                </Button>
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-34 max-w-325 text-[39px] font-normal leading-12.5 text-primary">
          Orebi is one of the world’s leading ecommerce brands and is
          internationally recognized for celebrating the essence of classic
          Worldwide cool looking style.
        </p>
        <div className="mt-29.5 grid grid-cols-3 gap-10">
          {aboutSections.map((item) => (
            <div key={item.id}>
              <Heading
                variant="h3"
                text={item.title}
                className="text-[25px] font-bold text-primary"
              />
              <Paragraph text={item.text} className="mt-2.75" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutIndex;