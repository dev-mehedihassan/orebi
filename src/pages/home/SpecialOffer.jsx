import React from "react";
import Container from "../../components/common/Container";
import Heading from "../../components/ui/Heading";

const SpecialOffer = ({ title = "Special Offers" }) => {
  return (
    <section className="bg-surface font-dm-sans pt-32 pb-26.5">
      <Container>
          <Heading
            variant="h2"
            text={title}
            className="text-[39px] font-bold text-primary"
          />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {productData.map(( item, index ) => (
                <ProductCard title={item.title} price={item.price} color={item.color} image={item.image} isNew={item.isNew} discount={item.discount} />
            ))}
        </div>
      </Container>
    </section>
  );
};

export default SpecialOffer;
