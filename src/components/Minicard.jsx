import React from 'react'
import minicarddata from './data/minicarddata'
function Minicard() {
  return (
    <>
    <section id="hero" class="hero section">
      <div class="hero-content">
    <div class="hero-features">
          <div class="container">
            <div class="row">
              {
                minicarddata.map((abc) => {
                  return(
                      <div class="col-lg-3 col-md-6" >
                <div class="feature-item">
                  <div class="icon">
                    <i class={abc.icon}></i>
                  </div>
                  <h4>{abc.title}</h4>
                  <p>{abc.discription}</p>
                </div>
              </div>
                  );
                })
              }
              
            </div>
          </div>
        </div>

        </div>
        </section>
    </>
  )
}

export default Minicard
