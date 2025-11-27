import React from 'react'
import '../styles/ContactInfo.css'

function ContactInfo() {
  return (
    <div className="contact-info-wrapper">
      <h2>Mes coordonnées</h2>
      <div className="section-underline"></div>

      <div className="contact-details">
        <h3>John Doe</h3>
        
        <div className="contact-item">
          <i className="bi bi-geo-alt-fill"></i>
          <span>40 rue Laure Diebold</span>
        </div>

        <div className="contact-item">
          <i className="bi bi-geo-alt-fill"></i>
          <span>69009 Lyon, France</span>
        </div>

        <div className="contact-item">
          <i className="bi bi-telephone-fill"></i>
          <span>10 20 30 40 50</span>
        </div>

        <div className="contact-item">
          <i className="bi bi-envelope-fill"></i>
          <span>john.doe@gmail.com</span>
        </div>
      </div>

      <div className="contact-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.626965754052!2d4.796403976503514!3d45.77866571098457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb020c2ef727%3A0xb9b7f651e4fb44f5!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon%2C%20France!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps - 40 Rue Laure Diebold, Lyon"
        ></iframe>
      </div>
    </div>
  )
}

export default ContactInfo

