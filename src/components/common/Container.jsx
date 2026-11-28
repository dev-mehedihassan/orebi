import React from 'react'

const Container = ({ className = '', children }) => {
  return (
    <div className={`w-full max-w-[1604px] mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14 3xl:px-16 ${className}`}>
        {children}
    </div>
  )
}

export default Container