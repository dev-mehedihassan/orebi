import React, { useState } from 'react'
import { FaMinus, FaPlus } from 'react-icons/fa'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import Line from '../../components/common/Line'
import Heading from '../../components/ui/Heading'
import Paragraph from '../../components/ui/Paragraph'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import {
    Accordion,
    AccordionItem,
    AccordionItemButton,
    AccordionItemHeading,
    AccordionItemPanel,
} from 'react-accessible-accordion';

const offices = [
  {
    id: 'germany',
    title: 'Germany Office',
    details: [
      '575 Crescent Ave. Quakertown, PA 18951',
      '+432 533 12 523',
      'info@domain.com',
      'Mon - Fri: 9am - 6pm',
    ],
  },
  {
    id: 'slovakia',
    title: 'Slovakia Office',
    details: [
      '575 Crescent Ave. Quakertown, PA 18951',
      '+432 533 12 523',
      'info@domain.com',
      'Mon - Fri: 9am - 6pm',
    ],
  },
  {
    id: 'lithuania',
    title: 'Lithuania Office',
    details: [
      '575 Crescent Ave. Quakertown, PA 18951',
      '+432 533 12 523',
      'info@domain.com',
      'Mon - Fri: 9am - 6pm',
    ],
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
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute left-20 top-1/2 -translate-y-1/2 w-113 bg-surface px-5 py-7.5">
            <Accordion>
              {offices.map((office, index) => (
                <AccordionItem key={office.id}>
                  <AccordionItemHeading onClick={() => setOpenOffice(office.id)}>
                    <AccordionItemButton className="flex items-center justify-between w-full text-left text-base font-bold text-primary cursor-pointer">
                      <span>{office.title}</span>
                      {openOffice == office.id ? <FaMinus className="text-xs text-primary" /> :  <FaPlus className="text-xs text-primary" /> }
                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel className="mt-5">
                    <ul className="grid grid-cols-1 gap-3">
                      {office?.details.map((info, detailIndex) => (
                        <li key={detailIndex}>
                          <Paragraph text={info} />
                        </li>
                      ))}
                    </ul>
                  </AccordionItemPanel>
                  {index < offices.length - 1 && <Line className="my-7.5" />}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ContactIndex