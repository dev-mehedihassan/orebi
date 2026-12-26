import React from 'react'
import SpecialOffer from './SpecialOffer'
import PromoBanner from './PromoBanner'
import { bestsellersData, newArrivalsData, productData } from "../../dummyData/productData";
import NewArrivals from './NewArrivals';
import CategoryBanner from './CategoryBanner';
import HeroBanner from './HeroBanner';

const HomeIndex = () => {
  return (
    <>
      <HeroBanner />
      <CategoryBanner />
      <NewArrivals title="New Arrivals" products={newArrivalsData} />
      <SpecialOffer title="Our Bestsellers" products={bestsellersData} />
      <PromoBanner />
      <SpecialOffer title="Special Offers" products={productData} />
    </>
  )
}

export default HomeIndex