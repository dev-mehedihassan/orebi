import React, { useState } from 'react'
import Container from './Container'
import Heading from '../ui/Heading'
import Paragraph from '../ui/Paragraph'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { FaSearch } from 'react-icons/fa'
import { useNavigate } from 'react-router'

const Error = () => {

  const [searchValue, setSearchValue] = useState()

  let navigate = useNavigate()

  const handleRedirect = () => {
    navigate("/")
  }

  return (
    <section>
      <Container>
        <div className='min-h-[125vh] flex items-center'>
          <div className="max-w-163">
            <Heading
              variant="h1"
              text="404"
              className="text-[200px] font-dm-sans font-bold leading-none text-primary"
            />
            <Paragraph
              text="The page you were looking for couldn't be found. The page could be removed or you misspelled the word while searching for it. Maybe try a search?"
              className="my-12.5"
            />
            <form className="relative border border-border py-5 pl-5 pr-12">
              <Input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Type to search"
                className="w-full text-base"
              />
              <button
                type="submit"
                className="absolute right-5 top-1/2 -translate-y-1/2 text-primary cursor-pointer"
              >
                <FaSearch className="text-base" />
              </button>
            </form>
            <Button className="mt-15" onClick={handleRedirect}>
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Error