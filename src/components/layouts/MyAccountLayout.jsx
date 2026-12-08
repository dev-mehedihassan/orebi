import React from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import Container from '../common/Container'
import Line from '../common/Line'
import BreadCrumb from '../common/BreadCrumb'

const dashboardItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    url: '/dashboard'
  },
  {
    id: 'others',
    label: 'Others',
    url: '/others' 
  },
  {
    id: 'downloads',
    label: 'Donwloads',
    url: '/downloads'
  },
  {
    id: 'addresses',
    label: 'Addresses',
    url: '/addresses'
  },
  {
    id: 'account-details',
    label: 'Account details',
    url: '/account-details'
  },
]

const MyAccountLayout = () => {

    const pathname = useLocation()

  return (
    <section className='bg-surface font-dm-sans pb-35'>
        <BreadCrumb
            title="My Account"
            routeName="My account"
            parentRouteName="Home"
            parentRouteUrl="/"
        />
        <Container>
            <div className="grid grid-cols-[234px_auto] gap-10">
                <div>
                    <ul>
                        {dashboardItems.map((item) => (
                            <li key={item.id}>
                                <Link
                                to={item.url}
                                className={`block w-full py-5 text-base leading-7.5 hover:text-primary transition-all duration-300 cursor-pointer ${pathname.pathname === item.url ? 'font-semibold text-primary' : 'text-secondary'}`}
                                >
                                    {item.label}
                                </Link>
                                <Line />
                            </li>
                        ))}
                        <li className='py-5'>
                            <button className="font-normal text-base leading-7.5 text-secondary hover:text-primary transition-all duration-300 cursor-pointer">
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
                <div>
                    <Outlet />
                </div>
            </div>
        </Container>
    </section>
  )
}

export default MyAccountLayout