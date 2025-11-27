import React, { useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Footer from '../components/Footer'
import GitHubModal from '../components/GitHubModal'

function Home() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="home">
      <Header onLogoClick={() => setShowModal(true)} />
      <Hero onShowModal={() => setShowModal(true)} />
      <About />
      <Footer />
      <GitHubModal show={showModal} handleClose={() => setShowModal(false)} />
    </div>
  )
}

export default Home
