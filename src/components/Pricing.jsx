import React from 'react'
import data from './data/Pricingdata'
function Pricing() {
  return (
    <>
     <section id="pricing" class="pricing section">

      <div class="container section-title" >
        <h2>Pricing</h2>
        <p>Check our Pricing</p>
      </div>

      <div class="container" >

        <div class="pricing-toggle-container mb-5" >
          <div class="pricing-toggle d-inline-flex align-items-center gap-3 px-3 py-2 rounded-pill">
            <span class="monthly active">Monthly</span>
            <label class="switch m-0">
              <input type="checkbox" aria-label="Toggle pricing"/>
              <span class="slider"></span>
            </label>
            <span class="yearly">Yearly</span>
          </div>
          <p class="hint mt-3 mb-0 small">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.</p>
        </div>

       <div className="row gy-4">
  {
    data.map((abc) => {
      return (
        <div  className="col-lg-4" >
          
          <article className="price-card h-100">
            
            <div className="card-head">
              <span className="badge-title">{abc.title}</span>
              <h3 className="title">{abc.subtitle}</h3>
              <p className="subtitle">{abc.description}</p>

              <div className="price-wrap">
                <span className="price price-monthly">
                  <sup>$</sup>{abc.monthlyprice}
                  <span className="period">/mo</span>
                </span>

                <span className="price price-yearly">
                  <sup>$</sup>{abc.yearprice}
                  <span className="period">/yr</span>
                </span>
              </div>
            </div>

            <ul className="feature-list list-unstyled mb-4">
              
              {
                abc.comment.map((item) => (
                  <li>
                    <i className="bi bi-check-circle"></i> {item.u}
                  </li>
                ))
              }
              {
                abc.mutecomment.map((muteitem)=>{
                  return(
                      <li className="muted">
                <i className="bi bi-dash-circle"></i>{muteitem.m}
              </li>
                  );
                })
              }
            </ul>

            <div className="cta">
              <a href="#" className="btn btn-choose w-100">
                Get Started
              </a>
            </div>

          </article>
        </div>
      );
    })
  }
</div>
      </div>

    </section>
    </>
  )
}

export default Pricing


