import React from 'react'

const Paragraph = ({ text, className}) => {
  return (
    <p className={`font-dm-sans font-normal text-base leading-7.5 text-secondary ${className}`}>{text}</p>
  )
}

export default Paragraph