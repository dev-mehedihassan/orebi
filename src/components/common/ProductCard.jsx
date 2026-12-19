import React from "react";
import Image from "../ui/Image";
import { FaHeart } from "react-icons/fa";
import { GoGitCompare } from "react-icons/go";
import { IoCart } from "react-icons/io5";

const ProductCard = (({ title, price, color, image, isNew, discount }) => {
  return (
    <div className="group font-dm-sans">
      <div className="relative aspect-16/16 w-full overflow-hidden bg-[#F5F5F5]">
        {isNew && (
          <span className="absolute top-5 left-5 z-10 inline-block bg-primary px-7 py-2 text-sm font-bold text-white capitalize">
            New
          </span>
        )}
        {discount && (
          <span className="absolute top-5 right-5 z-10 inline-block bg-secondary px-7 py-2 text-sm font-bold text-white capitalize">
            {discount}%
          </span>
        )}
        <Image
          src={image}
          alt={title}
          className="h-full w-full object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 z-10 grid w-full translate-y-full grid-cols-1 gap-5 bg-surface px-7.5 py-6.25 shadow transition-all duration-300 group-hover:translate-y-0">
          <div className="flex cursor-pointer items-center justify-end gap-4 text-base font-medium text-secondary transition-colors hover:text-primary">
            <span>Add to Wish List</span>
            <FaHeart className="text-primary" />
          </div>
          <div className="flex cursor-pointer items-center justify-end gap-4 text-base font-medium text-secondary transition-colors hover:text-primary">
            <span>Compare</span>
            <GoGitCompare className="text-primary" />
          </div>
          <div className="flex cursor-pointer items-center justify-end gap-4 text-base font-medium text-secondary transition-colors hover:text-primary">
            <span>Add to Cart</span>
            <IoCart className="text-primary" />
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="truncate text-base font-bold text-primary">
            {title}
          </h3>
          <span className="shrink-0 text-base text-secondary">{price}</span>
        </div>
        <p className="text-sm text-secondary">{color}</p>
      </div>
    </div>
  );
});

export default ProductCard;
