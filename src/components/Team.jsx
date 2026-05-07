import React from 'react'


import data from './data/team'
function Team() {
  return (
    <>
    <section id="team" class="team section">


      <div class="container section-title">
        <h2>Team</h2>
        <p>Our Hardworking Team</p>
      </div>

      <div class="container" >

        <div class="row gy-4">
          {
          data.map((abc)=>{
            return(
                <div class="col-lg-3 col-md-6" >
            <div class="member-card">
              <div class="member-image-wrapper">
                <img src={abc.image} class="img-fluid" alt="Team Member"/>
              </div>
              <div class="member-content">
                <h4 class="member-name">{abc.name}</h4>
                <span class="member-role">{abc.role}</span>
                <p class="member-bio">{abc.bio}</p>
                <div class="member-socials">
                  <a href="#"><i class="bi bi-twitter-x"></i></a>
                  <a href="#"><i class="bi bi-facebook"></i></a>
                  <a href="#"><i class="bi bi-linkedin"></i></a>
                  <a href="#"><i class="bi bi-instagram"></i></a>
                </div>
              </div>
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

export default Team
