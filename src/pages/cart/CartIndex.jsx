import React, { useState } from "react";
import { Link } from "react-router";
import { FaTimes, FaAngleDown } from "react-icons/fa";
import Container from "../../components/common/Container";
import BreadCrumb from "../../components/common/BreadCrumb";
import Heading from "../../components/ui/Heading";
import Button from "../../components/ui/Button";
import productImage from "../../assets/images/product-4.jpg";
import Image from "../../components/ui/Image";

const cartItemsData = [
  {
    id: 1,
    name: "Product name",
    price: 44.0,
    quantity: 1,
    size: "SIZE",
    image: productImage,
  },
];

const CartIndex = () => {
  const [cartItems, setCartItems] = useState(cartItemsData);

  const handleIncrease = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const handleDecrease = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState("");

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <section className="bg-surface font-dm-sans pb-35">
      <BreadCrumb
        title="Cart"
        routeName="Cart"
        parentRouteName="Home"
        parentRouteUrl="/"
      />
      <Container>
        <div className="overflow-x-auto border border-border">
          <table className="w-full min-w-180 border-collapse text-left">
            <thead>
              <tr className="bg-gray1 text-base font-bold text-primary">
                <th className="px-6 py-5">Product</th>
                <th className="px-6 py-5">Price</th>
                <th className="px-6 py-5">Quantity</th>
                <th className="px-6 py-5">Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-12 text-center text-secondary"
                  >
                    Your cart is empty.
                  </td>
                </tr>
              ) : (
                cartItems.map((item) => {
                  const rowTotal = item.price * item.quantity;

                  return (
                    <tr key={item.id} className="border-t border-border">
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-6">
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-primary hover:opacity-70 cursor-pointer"
                          >
                            <FaTimes className="text-sm" />
                          </button>
                          <div className="h-25 w-25 shrink-0 bg-[#F5F5F5] p-2 flex items-center justify-center">
                            <Image
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <p className="text-base font-bold text-primary">
                            {item.name}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-xl font-bold text-primary">
                        ${item.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-6">
                        <div className="inline-flex h-11 w-35 items-center justify-between border border-[#EAEAEA] px-4 text-secondary">
                          <button
                            type="button"
                            onClick={() => handleDecrease(item.id)}
                            className="px-1 cursor-pointer hover:text-primary"
                          >
                            -
                          </button>
                          <span className="text-sm text-primary">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleIncrease(item.id)}
                            className="px-1 cursor-pointer hover:text-primary"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-xl font-bold text-primary">
                        ${rowTotal.toFixed(2)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border px-6 py-5">
            <div className="flex flex-wrap items-center gap-6">
              <div className="relative w-59">
                <select
                  defaultValue="SIZE"
                  className="h-12.5 w-full appearance-none border border-[#EAEAEA] bg-surface px-5 pr-10 text-sm uppercase text-secondary focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option value="SIZE">SIZE</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
                <FaAngleDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-secondary" />
              </div>
              <button
                type="button"
                onClick={() => setShowCouponInput((prev) => !prev)}
                className="text-sm font-bold text-primary cursor-pointer hover:opacity-80"
              >
                Apply coupon
              </button>
            </div>
            <button
              type="button"
              className="text-sm font-bold text-primary cursor-pointer hover:opacity-80"
            >
              Update cart
            </button>
          </div>
          {showCouponInput && (
            <div className="flex flex-wrap items-center gap-3 border-t border-border bg-[#FAFAFA] px-6 py-4">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="h-10 border border-border bg-surface px-3 text-sm text-primary focus:outline-none focus:border-primary"
              />
              <Button type="button" className="px-5 text-sm">
                Apply
              </Button>
            </div>
          )}
        </div>
        <div className="mt-15 flex flex-col items-end">
          <Heading
            variant="h4"
            text="Cart totals"
            className="text-xl font-bold text-primary mb-6"
          />
          <div className="w-full max-w-161 border border-border">
            <div className="grid grid-cols-2 border-b border-border">
              <div className="border-r border-border px-5 py-4 text-base font-bold text-primary">
                Subtotal
              </div>
              <div className="px-5 py-4 text-base text-secondary">
                ${subtotal.toFixed(2)}
              </div>
            </div>
            <div className="grid grid-cols-2">
              <div className="border-r border-border px-5 py-4 text-base font-bold text-primary">
                Total
              </div>
              <div className="px-5 py-4 text-base font-bold text-primary">
                ${subtotal.toFixed(2)}
              </div>
            </div>
          </div>
          <Link to="/checkout" className="mt-7.5">
            <Button type="button" className="h-12.5 px-7">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default CartIndex;