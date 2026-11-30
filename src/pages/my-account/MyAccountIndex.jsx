import React, { useState } from 'react'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import Line from '../../components/common/Line'
import Paragraph from '../../components/ui/Paragraph'

const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard'
  },
  {
    id: 'others',
    label: 'Others'
  },
  {
    id: 'downloads',
    label: 'Donwloads'
  },
  {
    id: 'addresses',
    label: 'Addresses'
  },
  {
    id: 'account-details',
    label: 'Account details'
  },
  {
    id: 'logout',
    label: 'Logout'
  },
]

const MyAccountIndex = () => {
  return (
    <section className="bg-surface font-dm-sans pb-35">
      <BreadCrumb
        title="My Account"
        routeName="My account"
        parentRouteName="Home"
        parentRouteUrl="/"
      />
      <Container>
        <div className="flex gap-10">
          <aside className="w-58.5">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <span
                    className={`block w-full py-5 text-base leading-7.5 ${
                      item.active
                        ? 'font-bold text-primary'
                        : 'font-normal text-secondary'
                    }`}
                  >
                    {item.label}
                  </span>
                  <Line />
                </li>
              ))}
            </ul>
          </aside>
          <div className="flex-1 pt-4">
            <div className="flex flex-wrap gap-1">
              <Paragraph text="Hello" />
              <Paragraph text="admin" className="text-primary" />
              <Paragraph text="(not" />
              <Paragraph text="admin?" className="text-primary" />
              <Paragraph text="Log out)" className="text-primary" />
            </div>
            <div className="mt-7.5 max-w-229.5 flex flex-wrap gap-1">
              <Paragraph
                text="From your account dashboard you can view your"
                className="text-secondary"
              />
              <Paragraph
                text="recent orders,"
                className="text-primary"
              />
              <Paragraph
                text="manage your"
                className="text-secondary"
              />
              <Paragraph
                text="shipping and billing addresses,"
                className="text-primary"
              />
              <Paragraph
                text="and edit your"
                className="text-secondary"
              />
              <Paragraph
                text="password and account details."
                className="text-primary"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default MyAccountIndex