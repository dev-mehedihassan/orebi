import React from 'react'
import SpecialOffer from './SpecialOffer'
import PromoBanner from './PromoBanner'
import { bestsellersData, productData } from "../../dummyData/productData";

const HomeIndex = () => {
  return (
    <>
      <SpecialOffer title="Our Bestsellers" products={bestsellersData} />
      <PromoBanner />
      <SpecialOffer title="Special Offers" products={productData} />
    </>
  )
}

export default HomeIndex