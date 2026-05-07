import React from 'react'
import img1 from '../assets/assets/img/about/about-8.webp'
function Contentcard() {
  return (
   <>
   <section id="hero" class="hero section">

      <div class="hero-content">
   <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6" >
              <div className="content">
                <h1>Transforming Ideas Into Strategic Business Solutions</h1>
                <p>We partner with forward-thinking companies to accelerate growth, optimize operations, and unlock their full potential through innovative consulting approaches and data-driven insights.</p>
                <div className="cta-group">
                  <a href="#about" className="btn-primary">Start Your Journey</a>
                  <a href="https://www.youtube.com/watch?v=Y7f98aduVJ8" className="btn-secondary glightbox">
                    <i className="bi bi-play-circle"></i>
                    <span>Watch Our Story</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6" >
              <div className="hero-image">
                <img src={img1} alt="Corporate Business" className="img-fluid"/>
                <div className="floating-card" >
                  <div className="card-content">
                    <div className="metric">
                      <span className="number">150+</span>
                      <span className="label">Successful Projects</span>
                    </div>
                    <div className="metric">
                      <span className="number">98%</span>
                      <span className="label">Client Satisfaction</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
        </section>
   </>
  )
}

export default Contentcard
