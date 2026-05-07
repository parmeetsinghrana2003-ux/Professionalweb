import React from 'react'
import Carddata from '../components/data/Carddata'
function Card() {
  return (
    <>
    <section id="featured-services" class="featured-services section light-background">
      <div class="container" >
        <div class="row g-5">
    {
        Carddata.map((abc)=>{
          return(
            

          <div class="col-lg-3 col-md-6" >
            <div class="service-item">
              <div class="service-icon">
                <i class={abc.logo}></i>
              </div>
              <h3>{abc.title}</h3>
              <p>{abc.discription}</p>
              <a href="service-details.html" class="service-link">
                <span>Explore Service</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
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

export default Card
