import React from 'react'
import { Link } from 'react-router'
import { GoChevronRight } from 'react-icons/go'
import Container from '../common/Container'
import Heading from '../ui/Heading'

const BreadCrumb = ({ title, routeName, parentRouteName = 'Home', parentRouteUrl = '/' }) => {
  return (
    <section className="bg-surface pt-31 pb-31.75">
      <Container>
        <Heading
          variant="h2"
          text={title}
          className="text-[49px] font-dm-sans font-bold leading-none text-primary capitalize"
        />
        <div className="mt-2.75 flex items-center gap-x-2 font-dm-sans text-xs font-normal text-gray2">
          <Link
            to={parentRouteUrl}
            className="capitalize transition-all duration-300 hover:text-primary"
          >
            {parentRouteName}
          </Link>
          <GoChevronRight className="text-sm" />
          <span className="capitalize">{routeName}</span>
        </div>
      </Container>
    </section>
  )
}

export default BreadCrumb