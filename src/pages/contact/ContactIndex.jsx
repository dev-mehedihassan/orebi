import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import Line from '../../components/common/Line'
import Heading from '../../components/ui/Heading'
import Paragraph from '../../components/ui/Paragraph'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

const offices = [
  {
    id: 'germany',
    title: 'Germany Office',
    address: '575 Crescent Ave. Quakertown, PA 18951',
    phone: '+432 533 12 523',
    email: 'info@domain.com',
    hours: 'Mon - Fri: 9am - 6pm',
  },
  {
    id: 'slovakia',
    title: 'Slovakia Office',
    address: '575 Crescent Ave. Quakertown, PA 18951',
    phone: '+432 533 12 523',
    email: 'info@domain.com',
    hours: 'Mon - Fri: 9am - 6pm',
  },
  {
    id: 'lithuania',
    title: 'Lithuania Office',
    address: '575 Crescent Ave. Quakertown, PA 18951',
    phone: '+432 533 12 523',
    email: 'info@domain.com',
    hours: 'Mon - Fri: 9am - 6pm',
  },
]

const ContactIndex = () => {

  const [openOffice, setOpenOffice] = useState('lithuania')

  return (
    <section className="bg-surface font-dm-sans pb-35">
      <BreadCrumb
        title="Contacts"
        routeName="Contacts"
        parentRouteName="Home"
        parentRouteUrl="/"
      />
      <Container>
        <div className="max-w-195">
          <Heading
            variant="h3"
            text="Fill up a Form"
            className="text-[39px] font-bold leading-none text-primary"
          />
          <form className="mt-10.5">
            <div>
              <label className="block text-base font-bold leading-5.75 text-primary mb-2.5">
                Name
              </label>
              <Input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your name here"
                className="w-full pb-4 border-b border-border text-sm"
              />
            </div>
            <div className="mt-6">
              <label className="block text-base font-bold leading-5.75 text-primary mb-2.5">
                Email
              </label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Your email here"
                className="w-full pb-4 border-b border-border text-sm"
              />
            </div>
            <div className="mt-6">
              <label className="block text-base font-bold leading-5.75 text-primary mb-2.5">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Your message here"
                className="w-full resize-none pb-4 border-b border-border text-sm text-primary placeholder:text-secondary outline-none"
              />
            </div>
            <Button type="submit" className="mt-7.5 w-50 h-12.5">
              Post
            </Button>
          </form>
        </div>
        <div className="relative mt-35 h-143">
          <iframe
            title="Office Location Map"
            src="https://www.google.com/maps?q=Dhanmondi,Dhaka&output=embed"
            className="w-full h-full border-0"
          />
          <div className="absolute left-20 top-20 w-113 bg-surface px-5 py-7.5">
            {offices.map((office, index) => {
              const isOpen = openOffice === office.id
              return (
                <div key={office.id}>
                  <button
                    type="button"
                    onClick={() => setOpenOffice(isOpen ? '' : office.id)}
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-base font-bold text-primary">
                      {office.title}
                    </span>
                    {!isOpen && <FaPlus className="text-xs text-primary" />}
                  </button>
                  {isOpen && (
                    <div className="mt-5.5 flex flex-col gap-3 text-base text-secondary">
                      <Paragraph text={office.address} />
                      <Paragraph text={office.phone} />
                      <Paragraph text={office.email} />
                      <Paragraph text={office.hours} />
                    </div>
                  )}
                  {index < offices.length - 1 && <Line className="my-7.5" />}
                </div>
              )})}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ContactIndex