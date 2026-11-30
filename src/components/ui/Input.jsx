import React from 'react'

const Input = ({ type = 'text', placeholder = '', value, onChange, name, id, className = '', checked, defaultChecked }) => {
  return (
    <input type={type} placeholder={placeholder} value={value} onChange={onChange} name={name} id={id} className={`text-primary placeholder:text-secondary outline-none ${className}` } checked={checked}
      defaultChecked={defaultChecked}
    />
  )
}

export default Input