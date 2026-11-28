import React from 'react'

const Button = ({ children, type = 'button', onClick, className = '' }) => {
  return (
    <button type={type} onClick={onClick} className={`bg-primary px-12.5 py-4 text-surface text-sm font-dm-sans font-bold cursor-pointer ${className}`}
    >
      {children}
    </button>
  )
}

export default Button