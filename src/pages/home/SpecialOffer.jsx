import React from "react";
import Container from "../../components/common/Container";
import Heading from "../../components/ui/Heading";
import { productData } from "../../dummyData/productData";
import ProductCard from "../../components/common/ProductCard";

const SpecialOffer = ({ title, products = [] }) => {
  return (
    <section className="bg-surface font-dm-sans pt-32 pb-26.5">
      <Container>
          <Heading
            variant="h2"
            text={title}
            className="text-[39px] font-bold text-primary"
          />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-10">
            {products.map((item, index) => (
                <ProductCard key={item.id ?? index} title={item.title} price={item.price} color={item.color} image={item.image} isNew={item.isNew} discount={item.discount} />
            ))}
        </div>
      </Container>
    </section>
  );
};

export default SpecialOffer;
