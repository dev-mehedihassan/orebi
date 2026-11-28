import React from 'react'

const Container = ({ className = '', children }) => {
  return (
    <div className={`max-w-[1604px] mx-auto px-4 sm:px-6 ${className}`.trim()}>
        {children}
    </div>
  )
}

export default Container