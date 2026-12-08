import React from 'react'

const DashboardIndex = () => {

    const data = `
    <p>
      Hello <a href="/account-details">admin</a> (not <a href="/account-details">admin?</a> <a href="/login">Log out</a>)
    </p>
    <p>
      From your account dashboard you can view your <a href="/downloads">recent orders,</a> manage your <a href="/addresses">shipping and billing addresses,</a> and edit your <a href="/account-details">password and account details.</a>
    </p>
  `

  return (
    <section className="pt-4">
      <div
        dangerouslySetInnerHTML={{ __html: data }}
        className="[&>p]:text-base [&>p]:leading-7.5 [&>p]:text-secondary [&>p+p]:mt-7.5 [&>p+p]:max-w-165 [&_a]:text-primary"
      />
    </section>
  )
}

export default DashboardIndex