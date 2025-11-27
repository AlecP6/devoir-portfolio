import React from 'react'
import '../styles/Banner.css'

function Banner({ title, image = '/images/banner-services.jpg' }) {
  return (
    <section className="banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="banner-overlay"></div>
    </section>
  )
}

export default Banner

