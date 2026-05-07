import React from 'react'
import data from '../components/data/servicecarddata'
function Servicecard() {
  return (
    <>
    <section id="services" class="services section">

      
      <div class="container section-title" >
        <h2>Services</h2>
        <p>Check Our Services</p>
      </div>

      <div class="container" >

        <div class="row gy-5">
          {
          data.map((abc) => {
            return(
              <div class="col-lg-4 col-md-6" >
            <div class="service-item">
              <div class="service-icon">
                <i class={abc.icon}></i>
              </div>
              <h3>{abc.title}</h3>
              <p>{abc.discription}</p>
              <a href="service-details.html" class="service-link">
                <span>Learn More</span>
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

export default Servicecard
