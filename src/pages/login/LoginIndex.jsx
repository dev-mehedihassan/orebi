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
        <section className="bg-surface pb-35">
            <BreadCrumb
                parentRouteName="Home"
                parentRouteUrl="/"
                routeName="login"
                title="Login"
                />
            <Container>
                <Paragraph
                className="max-w-161"
                text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the."
                />
                <Line className="mt-15.5 mb-14.25" />
                <div>
                    <Heading
                        className="text-[39px] font-dm-sans font-bold leading-none text-primary"
                        text="Returning Customer"
                        variant="h3"
                    />
                    <form className="mt-10.5">
                        <div className="grid grid-cols-12 gap-10">
                            <div className="col-span-5">
                                <label className="block text-base font-dm-sans font-bold leading-5.75 text-primary mb-2.5">
                                    Email address
                                </label>
                                <Input
                                className="w-full pb-4 border-b border-border text-sm font-dm-sans font-normal placeholder:text-secondary"
                                id="login-email"
                                name="email"
                                placeholder="company@domain.com"
                                type="email"
                                />
                            </div>
                            <div className="col-span-5">
                                <label className="block text-base font-dm-sans font-bold leading-5.75 text-primary mb-2.5">
                                    Password
                                </label>
                                <Input
                                className="w-full pb-4 border-b border-border text-sm font-dm-sans font-normal placeholder:text-secondary"
                                id="login-password"
                                name="password"
                                placeholder="••••••••"
                                type="password"
                                />
                            </div>
                        </div>
                        <Button
                        className="mt-7.25 w-50 h-12.5"
                        type="submit"
                        >
                            Log in
                        </Button>
                    </form>
                </div>
                <Line className="mt-17.5 mb-14.5" />
                <div>
                    <Heading
                        className="text-[39px] font-dm-sans font-bold leading-none text-primary"
                        text="New Customer"
                        variant="h3"
                    />
                    <Paragraph
                        className="max-w-161 mt-9.5"
                        text="Creating an account allows you to check out faster, save multiple shipping addresses, and view or track your orders."
                    />
                    <Link to="/signup">
                        <Button className="mt-12.5">
                            Continue
                        </Button>
                    </Link>
                </div>
            </Container>
        </section>
    </>
  )
}

export default LoginIndex