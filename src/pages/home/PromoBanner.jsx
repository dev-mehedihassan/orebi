import React from "react";
import { Link } from "react-router";
import clockImage from "../../assets/images/clock-banner.jpg";
import Container from "../../components/common/Container";
import Button from "../../components/ui/Button";
import Paragraph from "../../components/ui/Paragraph";
import Heading from "../../components/ui/Heading";

const PromoBanner = () => {
  return (
    <section className="bg-surface font-dm-sans">
      <Container>
        <div
          style={{ backgroundImage: `url(${clockImage})` }}
          className="py-15 grid grid-cols-[633px_auto] gap-12.5"
        >
          <div />
          <div className="max-w-132.75">
            <Heading
                variant="h2"
                text="Phone of the year"
                className="text-[39px] font-bold text-primary"
            />
            <Paragraph
              text="Lorem Ipsum is simply dummy text of the printing and typesetting industry orem Ipsum.."
              className="pt-9.5 pb-11"
            />
            <Link to="/shop">
              <Button>
                Shop Now
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PromoBanner;
