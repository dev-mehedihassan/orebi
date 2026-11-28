import React from 'react'
import { Link } from 'react-router'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'
import Heading from '../../components/ui/Heading'
import Paragraph from '../../components/ui/Paragraph'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import Line from '../../components/common/Line'

const LoginIndex = () => {
  return (
    <>
        <BreadCrumb title="Login" routeName="login" parentRouteName='Home' parentRouteUrl='/' />
    </>
  )
}

export default LoginIndex