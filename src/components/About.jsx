import React from 'react'
import '../styles/About.css'

function About() {
  return (
    <section className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-left">
            <h2>À propos</h2>
            <div className="about-image">
              <img src="/images/developer.jpg" alt="Développeur au travail" />
            </div>
            <div className="about-text">
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Optio, necessitatibus consectetur tempore porttendis nostrum, ex dolectus recientis impedit aut iure enim placerat? Natus, neque at?</p>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Optio, necessitatibus consectetur tempore porttendis nostrum, ex dolectus recientis impedit aut iure enim placerat? Natus, neque at?</p>
              <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Optio, necessitatibus consectetur tempore porttendis nostrum, ex dolectus recientis impedit aut iure enim placerat? Natus, neque at?</p>
            </div>
          </div>

          <div className="about-right">
            <h2>Mes compétences</h2>
            <div className="skills">
              <div className="skill">
                <div className="skill-header">
                  <span>HTML5</span>
                  <span>90%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress html" style={{width: '90%'}}></div>
                </div>
              </div>

              <div className="skill">
                <div className="skill-header">
                  <span>CSS3</span>
                  <span>80%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress css" style={{width: '80%'}}></div>
                </div>
              </div>

              <div className="skill">
                <div className="skill-header">
                  <span>JAVASCRIPT</span>
                  <span>70%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress js" style={{width: '70%'}}></div>
                </div>
              </div>

              <div className="skill">
                <div className="skill-header">
                  <span>PHP</span>
                  <span>60%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress php" style={{width: '60%'}}></div>
                </div>
              </div>

              <div className="skill">
                <div className="skill-header">
                  <span>REACT</span>
                  <span>50%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress react" style={{width: '50%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

