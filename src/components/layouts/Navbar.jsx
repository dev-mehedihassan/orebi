import React from 'react'
import Container from '../common/Container'
import Image from '../ui/Image'
import logo from '../../assets/images/logo.png'
import { menuData } from '../../dummyData/menuData'
import { Link, useLocation } from 'react-router'

const Navbar = () => {

  const pathname = useLocation()

  return (
    <header className="bg-surface py-8">
      <Container>
        <nav className="flex items-center justify-between lg:grid lg:grid-cols-3">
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
    </header>
  )
}

export default Navbar