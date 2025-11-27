import React from 'react'
import '../styles/ServiceCard.css'

function ServiceCard({ icon, title, description }) {
  return (
    <div className="service-card">
      <div className="service-icon">
        <i className={`bi ${icon}`}></i>
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
    </div>
  )
}

export default ServiceCard

