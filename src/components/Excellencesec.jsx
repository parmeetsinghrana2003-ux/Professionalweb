import React from 'react'
import data from './data/Excellencedata'
function Excellencesec() {
  return (
    <>
    <section id="stats" class="stats section">

      <div class="container" >

        <div class="row justify-content-center mb-5">
          <div class="col-lg-8 text-center">
            <h2 class="section-headline mb-4">Measurable Excellence in Every Detail</h2>
            <p class="section-description">Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Mauris viverra veniam sit amet lacus cursus.</p>
          </div>
        </div>

        <div class="stats-grid row g-0 justify-content-center">
          <div class="col-lg-10">
            <div class="stats-container">

              {
                data.map((abc)=>{
                  return(
                      <div class="stat-item" >
                <div class="stat-content">
                  <div class="stat-number">
                    <span data-purecounter-start="0" data-purecounter-end="15" data-purecounter-duration="2" class="purecounter"></span><span>{abc.logo}</span>
                  </div>
                  <div class="stat-divider"></div>
                  <div class="stat-label">{abc.title}</div>
                  <p class="stat-description">{abc.discription}</p>
                </div>
              </div>
                  );
                })
              }

            </div>
          </div>
        </div>

        <div class="row justify-content-center mt-5">
          <div class="col-lg-6 text-center">
            <div class="achievement-badge">
              <div class="badge-icon">
                <i class="bi bi-award"></i>
              </div>
              <div class="badge-content">
                <h4 class="badge-title">Industry Recognition</h4>
                <p class="badge-text">Awarded "Excellence in Innovation" for three consecutive years by leading industry organizations.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </section>
    </>
  )
}

export default Excellencesec
