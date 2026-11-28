import React from 'react'

const Error = () => {
  return (
    <section className="bg-surface font-dm-sans pt-20 pb-35">
      <Container>
        <div className="max-w-[644px]">
          <h1 className="text-[200px] font-bold leading-none text-primary">
            404
          </h1>

          <p className="mt-4 text-base leading-[30px] text-secondary">
            The page you were looking for couldn't be found. The page could be
            removed or you misspelled the word while searching for it. Maybe try
            a search?
          </p>

          <form className="relative mt-12">
            <Input
              type="text"
              placeholder="Type to search"
              className="w-full h-[71px] pl-5 pr-12"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-5 top-1/2 -translate-y-1/2 text-primary cursor-pointer"
            >
              <FaSearch className="text-base" />
            </button>
          </form>

          <Link to="/" className="inline-block mt-15">
            <Button className="w-[200px] h-[50px]">
              Back to Home
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}

export default Error