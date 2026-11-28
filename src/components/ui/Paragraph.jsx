import React from 'react'

const Paragraph = ({ text, className, title}) => {
  return (
    <p className={`font-dm-sans font-normal text-base leading-7.5 text-secondary ${className}`} title={title}>{text}</p>
  )
}

export default Paragraph