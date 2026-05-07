import React from 'react'
// import card1 from '../assets/assets/img/clients/clients-1.webp'
// import card2 from '../assets/assets/img/clients/clients-2.webp'
// import card3 from '../assets/assets/img/clients/clients-3.webp'
// import card4 from '../assets/assets/img/clients/clients-4.webp'
// import card5 from '../assets/assets/img/clients/clients-5.webp'
// import card6 from '../assets/assets/img/clients/clients-6.webp'
import data from './data/clientsecdata'
function Clientsec() {
  return (
    <>
     <section id="clients" class="clients section">

      <div class="container" >

        <div class="row gy-4">
          {
            data.map((abc)=>{
              return(
                <div class="col-xl-2 col-lg-3 col-md-4 col-6" >
                 <div class="client-item">
                  <img src={abc.image} class="img-fluid" alt="Client 1"/>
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

export default Clientsec
