import React from 'react'

const Button = ({ children, type = 'button', onClick, className = '' }) => {
  return (
    <button type={type} onClick={onClick} className={`px-12.5 py-4 border border-primary text-primary hover:text-surface text-sm font-dm-sans font-bold bg-transparent hover:bg-primary transition-all duration-300 inline-block cursor-pointer ${className}`}
    >
      {children}
    </button>
  )
}

export default Button