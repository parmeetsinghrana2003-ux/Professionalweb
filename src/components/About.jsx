import React from 'react'
import img2 from '../assets/assets/img/about/about-square-8.webp'
function About() {
  return (
    <>
    <section id="about" class="about section">

     
      <div class="container section-title">
        <h2>About</h2>
        <p>Find Out More About Us</p>
      </div>

      <div class="container">

        <div class="row">
          <div class="col-lg-6" >
            <div class="content">
              <h2>Building Excellence Through Innovation and Integrity</h2>
              <p class="lead">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p>

              <div class="description">
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
              </div>

              <div class="stats-row">
                <div class="stat-item" >
                  <div class="stat-number">
                    <span data-purecounter-start="0" data-purecounter-end="15" data-purecounter-duration="1" class="purecounter"></span>+
                  </div>
                  <div class="stat-label">Years of Excellence</div>
                </div>

                <div class="stat-item" >
                  <div class="stat-number">
                    <span data-purecounter-start="0" data-purecounter-end="500" data-purecounter-duration="1" class="purecounter"></span>+
                  </div>
                  <div class="stat-label">Satisfied Clients</div>
                </div>

                <div class="stat-item" >
                  <div class="stat-number">
                    <span data-purecounter-start="0" data-purecounter-end="1200" data-purecounter-duration="1" class="purecounter"></span>+
                  </div>
                  <div class="stat-label">Projects Completed</div>
                </div>
              </div>

              <div class="cta-section" >
                <a href="#team" class="btn-link">Meet Our Team <i class="bi bi-arrow-right"></i></a>
              </div>
            </div>
          </div>

          <div class="col-lg-6" >
            <div class="image-container">
              <img src={img2} alt="About Us" class="img-fluid"/>
              <div class="image-overlay">
                <div class="overlay-content">
                  <i class="bi bi-award"></i>
                  <div class="overlay-text">
                    <h4>Award Winning</h4>
                    <p>Excellence in Service</p>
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

export default About
