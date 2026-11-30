import React from 'react'
import { FaCaretDown } from 'react-icons/fa'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import Line from '../../components/common/Line'
import Heading from '../../components/ui/Heading'
import Paragraph from '../../components/ui/Paragraph'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

const SignUpIndex = () => {

    const labelStyle = "block text-base font-dm-sans font-bold leading-5.75 text-primary mb-2.5"
    const inputStyle = "w-full pb-4 border-b border-border text-sm font-dm-sans font-normal"

  return (
    <section className="bg-surface pb-35">
      <BreadCrumb
        title="Sign up"
        routeName="Sign up"
        parentRouteName="Home"
        parentRouteUrl="/"
      />
      <Container>
        <Paragraph
          className="max-w-161 font-dm-sans"
          text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."
        />
        <Line className="mt-15.5 mb-14.25" />
        <form>
          <div>
            <Heading
              variant="h3"
              text="Your Personal Details"
              className="text-[39px] font-dm-sans font-bold leading-none text-primary"
            />
            <div className="mt-10.5 grid grid-cols-12 gap-x-10 gap-y-6">
              <div className="col-span-5">
                <label className={labelStyle}>
                  First Name
                </label>
                <Input
                  id="signup-first-name"
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  Last Name
                </label>
                <Input
                  id="signup-last-name"
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  Email address
                </label>
                <Input
                  id="signup-email"
                  name="email"
                  type="email"
                  placeholder="company@domain.com"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  Telephone
                </label>
                <Input
                  id="signup-telephone"
                  name="telephone"
                  type="tel"
                  placeholder="Your phone number"
                  className={inputStyle}
                />
              </div>
            </div>
          </div>
          <Line className="mt-17.5 mb-14.5" />
          <div>
            <Heading
              variant="h3"
              text="New Customer"
              className="text-[39px] font-dm-sans font-bold leading-none text-primary"
            />
            <div className="mt-10.75 grid grid-cols-12 gap-x-10 gap-y-6">
              <div className="col-span-5">
                <label className={labelStyle}>
                  Address 1
                </label>
                <Input
                  id="signup-address-1"
                  name="address1"
                  type="text"
                  placeholder="4279 Zboncak Port Suite 6212"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  Address 2
                </label>
                <Input
                  id="signup-address-2"
                  name="address2"
                  type="text"
                  placeholder="—"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  City
                </label>
                <Input
                  id="signup-city"
                  name="city"
                  type="text"
                  placeholder="Your city"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  Post Code
                </label>
                <Input
                  id="signup-post-code"
                  name="postCode"
                  type="text"
                  placeholder="05228"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  Division
                </label>
                <div className="relative">
                  <select
                    id="signup-division"
                    name="division"
                    defaultValue=""
                    className="w-full appearance-none pb-4 pr-8 border-b border-border bg-surface text-sm text-secondary outline-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Please select
                    </option>
                    <option value="dhaka">Dhaka</option>
                    <option value="chittagong">Chittagong</option>
                    <option value="sylhet">Sylhet</option>
                  </select>
                  <FaCaretDown className="pointer-events-none absolute right-0 top-1/3 -translate-y-1/2 text-xs text-secondary" />
                </div>
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  District
                </label>
                <div className="relative">
                  <select
                    id="signup-district"
                    name="district"
                    defaultValue=""
                    className="w-full appearance-none pb-4 pr-8 border-b border-border bg-surface text-sm text-secondary outline-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Please select
                    </option>
                    <option value="dhaka">Dhaka</option>
                    <option value="gazipur">Gazipur</option>
                    <option value="narayanganj">Narayanganj</option>
                  </select>
                  <FaCaretDown className="pointer-events-none absolute right-0 top-1/3 -translate-y-1/2 text-xs text-secondary" />
                </div>
              </div>
            </div>
          </div>
          <Line className="mt-17.5 mb-14.5" />
          <div>
            <Heading
              variant="h3"
              text="Your Password"
              className="text-[39px] font-dm-sans font-bold leading-none text-primary"
            />
            <div className="mt-10.5 grid grid-cols-12 gap-10">
              <div className="col-span-5">
                <label className={labelStyle}>
                  Password
                </label>
                <Input
                  id="signup-password"
                  name="password"
                  type="password"
                  placeholder="Password"
                  className={inputStyle}
                />
              </div>
              <div className="col-span-5">
                <label className={labelStyle}>
                  Repeat Password
                </label>
                <Input
                  id="signup-repeat-password"
                  name="repeatPassword"
                  type="password"
                  placeholder="Repeat password"
                  className={inputStyle}
                />
              </div>
            </div>
          </div>
          <Line className="mt-17.5 mb-16.25" />
          <div className="text-sm font-dm-sans font-normal text-secondary">
            <label className="inline-flex items-center gap-3.75 cursor-pointer">
              <Input
                type="checkbox"
                name="privacyPolicy"
                className="w-3 h-3 appearance-none border border-secondary checked:bg-secondary cursor-pointer"
              />
              <span>I have read and agree to the Privacy Policy</span>
            </label>
            <div className="mt-5.75 flex items-center gap-8.5">
              <span>Subscribe Newsletter</span>
              <label className="inline-flex items-center gap-3.75 cursor-pointer">
                <Input
                  type="radio"
                  name="newsletter"
                  value="yes"
                  className="w-3 h-3 appearance-none border border-secondary checked:bg-secondary cursor-pointer"
                />
                <span>Yes</span>
              </label>
              <label className="inline-flex items-center gap-3.75 cursor-pointer">
                <Input
                  type="radio"
                  name="newsletter"
                  value="no"
                  defaultChecked
                  className="w-3 h-3 appearance-none border border-secondary checked:bg-secondary cursor-pointer"
                />
                <span>No</span>
              </label>
            </div>
            <Button type="submit" className="mt-6.75 w-50 h-12.5">
              Log in
            </Button>
          </div>
        </form>
      </Container>
    </section>
  )
}

export default SignUpIndex