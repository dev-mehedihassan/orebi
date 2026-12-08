import React, { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import Container from '../common/Container'
import Line from '../common/Line'
import BreadCrumb from '../common/BreadCrumb'
import Heading from '../ui/Heading'
import Paragraph from '../ui/Paragraph'
import Button from '../ui/Button'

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

    const navigate = useNavigate()
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)

    const handleConfirmLogout = () => {
        setIsLogoutModalOpen(false)
        navigate('/login')
    }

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
                        <li className="py-5">
                            <button
                                type="button"
                                onClick={() => setIsLogoutModalOpen(true)}
                                className="font-normal text-base leading-7.5 text-secondary hover:text-primary transition-all duration-300 cursor-pointer"
                            >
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

        {isLogoutModalOpen && (
        <div
          onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsLogoutModalOpen(false)
              }
            }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
        >
          <div className="w-full max-w-110 bg-surface border border-border p-7.5">
            <Heading
              variant="h4"
              text="Confirm Logout"
              className="text-xl font-bold text-primary"
            />
            <Paragraph
              text="Are you sure you want to log out of your account?"
              className="mt-3"
            />
            <Line className="my-6" />
            <div className="flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => setIsLogoutModalOpen(false)}
                className="h-12.5 px-6 border border-border text-sm font-bold text-primary hover:bg-black/5 transition-all duration-300 cursor-pointer"
              >
                Cancel
              </button>
              <Button
                type="button"
                onClick={handleConfirmLogout}
                className="h-12.5 px-7"
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default MyAccountLayout