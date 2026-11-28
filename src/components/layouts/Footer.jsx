import React from 'react'
import { FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import Container from '../common/Container'
import Heading from '../ui/Heading'
import Paragraph from '../ui/Paragraph'
import Image from '../ui/Image'
import logo from '../../assets/images/logo.png'
import { footerMenus, footerContact, footerSocials, copyrightText } from '../../dummyData/footerUrl'
import { Link } from 'react-router'

const socialIcons = {
  facebook: <FaFacebookF className="text-base" />,
  linkedin: <FaLinkedinIn className="text-base" />,
  instagram: <FaInstagram className="text-base" />
}

const Footer = () => {
  return (
    <footer className="bg-gray py-13">
      <Container>
        <div className="grid grid-cols-12 items-start gap-10">
          <div className="col-span-9 grid grid-cols-4 items-start gap-12">
            <div>
              <Heading
                variant="h3"
                text="MENU"
                className="font-dm-sans text-base font-bold uppercase text-primary mb-4.25"
              />
              <ul className="grid grid-cols-1 gap-1.5">
                {footerMenus.menu.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.url}
                      className="font-dm-sans text-sm font-normal text-gray2 transition-all duration-300 hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Heading
                variant="h3"
                text="SHOP"
                className="font-dm-sans text-base font-bold uppercase text-primary mb-4.25"
              />
              <ul className="grid grid-cols-1 gap-1.5">
                {footerMenus.shop.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.url}
                      className="font-dm-sans text-sm font-normal text-gray2 transition-all duration-300 hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Heading
                variant="h3"
                text="HELP"
                className="font-dm-sans text-base font-bold uppercase text-primary mb-4.25"
              />
              <ul className="grid grid-cols-1 gap-1.5">
                {footerMenus.help.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.url}
                      className="font-dm-sans text-sm font-normal text-gray2 transition-all duration-300 hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1">
              <Heading
                variant='h3'
                text={footerContact.phone}
                className="font-dm-sans text-base font-bold text-primary leading-6.75"
              />
              <Heading
                variant='h3'
                text={footerContact.email}
                className="font-dm-sans text-base font-bold text-primary leading-6.75 mt-1"
              />
              <Paragraph
                text={footerContact.address}
                className="font-dm-sans text-sm font-normal text-gray2 leading-5.75 mt-3.75"
              />
            </div>
          </div>
          <div className="col-span-3 justify-self-end">
            <Link to="/">
              <Image src={logo} />
            </Link>
          </div>
        </div>
        <div className="mt-16.25 grid grid-cols-2 items-center">
          <div className="grid grid-flow-col auto-cols-max items-center gap-6.5">
            {footerSocials.map((item, index) => (
              <Link
                key={index}
                to={item.url}
                target="_blank"
                className="text-primary"
              >
                {socialIcons[item.icon]}
              </Link>
            ))}
          </div>
          <div className="justify-self-end">
            <Paragraph
              text={copyrightText}
              className="font-dm-sans text-sm font-normal leading-5.75 text-gray2"
            />
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer