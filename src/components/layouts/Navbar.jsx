import React, { useState } from 'react'
import Container from '../common/Container'
import Image from '../ui/Image'
import Input from '../ui/Input'
import logo from '../../assets/images/logo.png'
import { menuData } from '../../dummyData/menuData'
import { Link, useLocation } from 'react-router'
import { HiOutlineMenuAlt2 } from 'react-icons/hi'
import Paragraph from '../ui/Paragraph'
import { FaCaretDown, FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'

const Navbar = () => {

  const [searchValue, setSearchValue] = useState()

  const pathname = useLocation()

  return (
    <header className="bg-surface">
      <Container>
        <nav className="flex items-center justify-between lg:grid lg:grid-cols-3 py-8">
          <div>
            <Link to="/">
              <Image src={logo} />
            </Link>
          </div>
          <ul className="hidden lg:flex items-center justify-center gap-8 lg:gap-10">
            {menuData.map((item, index) => (
              <li key={index}>
                <Link to={item.url} className={`text-sm capitalize font-dm-sans font-normal transition-all duration-300 hover:text-primary ${item.url === pathname.pathname ? 'text-primary' : 'text-secondary'}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block" />
        </nav>
      </Container>
      <div className='bg-gray1 py-6.25'>
        <Container>
          <div className="flex items-center justify-between">
            <div>
              <button
                type="button"
                className="flex items-center gap-2.5 text-sm font-normal text-primary cursor-pointer"
              >
                <HiOutlineMenuAlt2 className="text-base text-primary" />
                <Paragraph
                  text="Shop by Category"
                  className="font-dm-sans text-sm font-normal text-primary leading-none"
                />
              </button>
            </div>
            <div className="w-full max-w-150">
              <div className="relative bg-surface">
                <Input
                  type="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search Products"
                  className="w-full h-12.5 py-4 pl-5 pr-12 text-base"
                />
                <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-primary cursor-pointer">
                  <FaSearch className="text-base" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-10.25">
              <Link to="/my-account" className="flex items-center gap-2.5 text-primary">
                <FaUser className="text-base" />
                <FaCaretDown className="text-sm" />
              </Link>
              <Link to="/cart" className="text-primary">
                <FaShoppingCart className="text-base" />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </header>
  )
}

export default Navbar