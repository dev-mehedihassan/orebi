import React, { useState } from 'react'
import { Link } from 'react-router'
import { FaAngleDown } from 'react-icons/fa6'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import Heading from '../../components/ui/Heading'
import Paragraph from '../../components/ui/Paragraph'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

const CheckoutIndex = () => {

    const [selectedPayment, setSelectedPayment] = useState('bank-1')

  return (
    <section className="bg-surface font-dm-sans pb-35">
      <BreadCrumb
        title="Checkout"
        routeName="Checkout"
        parentRouteName="Home"
        parentRouteUrl="/"
      />
      <Container>
        <div className="mb-29.5 flex flex-wrap items-center gap-1">
          <Paragraph text="Have a coupon?" />
          <button
            type="button"
            className="text-base leading-7.5 text-primary cursor-pointer"
          >
            Click here to enter your code
          </button>
        </div>
        <div className="max-w-263.5">
          <Heading
            variant="h3"
            text="Billing Details"
            className="text-[39px] font-bold text-primary mb-10.5"
          />
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                  First Name *
                </label>
                <Input
                  type="text"
                  placeholder="First Name"
                  className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                  Last Name *
                </label>
                <Input
                  type="text"
                  placeholder="Last Name"
                  className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                Companye Name (optional)
              </label>
              <Input
                type="text"
                placeholder="Company Name"
                className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                Country *
              </label>
              <div className="relative">
                <select
                  defaultValue=""
                  className="w-full appearance-none border-0 border-b border-border bg-transparent pb-4 pr-8 text-sm text-secondary focus:outline-none  cursor-pointer"
                >
                  <option value="" disabled>
                    Please select
                  </option>
                  <option value="bd">Bangladesh</option>
                  <option value="us">United States</option>
                  <option value="uk">United Kingdom</option>
                </select>
                <FaAngleDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-xs" />
              </div>
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                Street Address *
              </label>
              <Input
                type="text"
                placeholder="House number and street name"
                className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
              <Input
                type="text"
                placeholder="Apartment, suite, unit etc. (optional)"
                className="mt-4 w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                Town/City *
              </label>
              <Input
                type="text"
                placeholder="Town/City"
                className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                County (optional)
              </label>
              <Input
                type="text"
                placeholder="County"
                className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                Post Code *
              </label>
              <Input
                type="text"
                placeholder="Post Code"
                className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                Phone *
              </label>
              <Input
                type="tel"
                placeholder="Phone"
                className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                Email Address *
              </label>
              <Input
                type="email"
                placeholder="Email"
                className="w-full border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
            <div className="pt-26">
              <Heading
                variant="h3"
                text="Additional Information"
                className="text-[39px] font-bold text-primary mb-10.5"
              />
              <div>
                <label className="block text-base font-bold leading-6 text-primary mb-2.5">
                  Other Notes (optional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Notes about your order, e.g. special notes for delivery."
                  className="w-full resize-none border-0 border-b border-border pb-4 text-sm text-secondary placeholder:text-secondary focus:outline-none"
                />
              </div>
            </div>
            <div className="pt-26">
              <Heading
                variant="h3"
                text="Your Order"
                className="text-[39px] font-bold text-primary mb-12"
              />
              <div className="max-w-161 border border-border">
                <div className="grid grid-cols-2 border-b border-border">
                  <div className="border-r border-border px-5 py-4 text-base font-bold text-primary">
                    Product
                  </div>
                  <div className="px-5 py-4 text-base text-secondary">
                    Total
                  </div>
                </div>
                <div className="grid grid-cols-2 border-b border-border">
                  <div className="border-r border-border px-5 py-4 text-base font-bold text-primary">
                    Product name x 1
                  </div>
                  <div className="px-5 py-4 text-base text-secondary">
                    389.99 $
                  </div>
                </div>
                <div className="grid grid-cols-2 border-b border-border">
                  <div className="border-r border-border px-5 py-4 text-base font-bold text-primary">
                    Subtotal
                  </div>
                  <div className="px-5 py-4 text-base text-primary">
                    389.99 $
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <div className="border-r border-border px-5 py-4 text-base font-bold text-primary">
                    Total
                  </div>
                  <div className="px-5 py-4 text-base text-primary">
                    389.99 $
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-15 max-w-263.5 border border-border p-8.5">
              <div>
                <label className="inline-flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank-1"
                    checked={selectedPayment === 'bank-1'}
                    onChange={() => setSelectedPayment('bank-1')}
                    className="accent-primary cursor-pointer"
                  />
                  <span
                    className={`text-base ${
                      selectedPayment === 'bank-1'
                        ? 'font-bold text-primary'
                        : 'font-normal text-secondary'
                    }`}
                  >
                    Bank
                  </span>
                </label>
                {selectedPayment === 'bank-1' && (
                  <div className="relative mt-5 bg-[#F7F8F9] px-6.5 py-5 text-sm text-secondary">
                    <span className="absolute -top-2 left-6 h-4 w-4 rotate-45 bg-[#F7F8F9]" />
                    Pay via Bank; you can pay with your credit card if you don’t have a Bank account.
                  </div>
                )}
              </div>
              <div className="mt-6">
                <label className="inline-flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank-2"
                    checked={selectedPayment === 'bank-2'}
                    onChange={() => setSelectedPayment('bank-2')}
                    className="accent-primary cursor-pointer"
                  />
                  <span
                    className={`text-base ${
                      selectedPayment === 'bank-2'
                        ? 'font-bold text-primary'
                        : 'font-normal text-secondary'
                    }`}
                  >
                    Bank 2
                  </span>
                </label>
                {selectedPayment === 'bank-2' && (
                  <div className="relative mt-5 bg-[#F7F8F9] px-6.5 py-5 text-sm text-secondary">
                    <span className="absolute -top-2 left-6 h-4 w-4 rotate-45 bg-[#F7F8F9]" />
                    Pay via Bank 2; direct bank transfer option.
                  </div>
                )}
              </div>
              <p className="mt-6 max-w-245 text-base leading-7.5 text-secondary">
                Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our{' '}
                <Link to="/privacy-policy" className="text-primary">
                  privacy policy.
                </Link>
              </p>
              <div className="mt-6">
                <Button type="submit" className="h-12.5 px-11.5">
                  Proceed to Bank
                </Button>
              </div>
            </div>
          </form>
        </div>
      </Container>
    </section>
  )
}

export default CheckoutIndex