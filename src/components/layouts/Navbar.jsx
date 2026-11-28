import React from 'react'
import Container from '../common/Container'
import Image from '../ui/Image'
import logo from '../../assets/images/logo.png'
import { menuData } from '../../dummyData/menuData'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <header className="w-full bg-surface py-6">
      <Container>
        <nav className="flex items-center justify-between md:grid md:grid-cols-3">
          <div className="justify-self-start">
            <Link to="/" className="inline-flex items-center">
              <Image src={logo} className="h-4 w-auto" />
            </Link>
          </div>
          <ul className="hidden md:flex items-center justify-center gap-8 lg:gap-10 justify-self-center">
            {menuData.map((item, index) => (
              <li key={index}>
                <Link to={item.url} className={`text-sm font-dm-sans transition-colors hover:text-primary`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:block justify-self-end" />
        </nav>
      </Container>
    </header>
  )
}

export default Navbar