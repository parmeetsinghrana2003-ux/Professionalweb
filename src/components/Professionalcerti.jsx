import React from 'react'
import data from './data/certificatedata'
import data2 from './data/Tooldata'
function Professionalcerti() {
  return (
    <>
     <section id="skills" class="skills section">

      <div class="container" >
    <div class="certification-area mt-5" >
          <div class="row align-items-center">
            <div class="col-lg-6">
              <div class="cert-content">
                <h4 class="cert-title">Professional Certifications</h4>
                <p class="cert-description">Continuous learning and professional development ensure that skills remain current with industry standards and emerging technologies.</p>
                <div class="cert-list">
                  {
                    data.map((abc)=>{
                      return(
                        <div class="cert-item">
                    <i class="bi bi-award"></i>
                    <span>{abc.certificate}</span>
                  </div>
                      );
                    })
                  }

                </div>
              </div>
            </div>

            <div class="col-lg-6">
              <div class="tools-showcase">
                <h5 class="tools-title">Essential Tools</h5>
                <div class="tools-grid">
                  {
                    data2.map((abc)=>{
                      return(
                          <span class="tool-tag">{abc.tool}</span>
                      );
                    })
                  }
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

export default Professionalcerti
