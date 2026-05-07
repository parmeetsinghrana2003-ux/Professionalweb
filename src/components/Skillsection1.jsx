import React from 'react'
import data from './data/skillsectiondata'
function Skillsection1() {
  return (
    <>
    <section id="skills" class="skills section">

      <div class="container" >

        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="intro-content text-center mb-5" >
              <p class="lead-text">Expertise refined through years of dedicated practice and continuous learning</p>
            </div>
          </div>
        </div>

        <div class="skills-grid">
          {
              data.map((abc)=>{
                return(
                  <div class="skill-item skills-animation">
            <div class="skill-icon">
              <i class={abc.icon}></i>
            </div>
            <h3 class="skill-name">{abc.title}</h3>
            <div class="skill-level">
              <span class="level-text">{abc.subtitle}</span>
              <div class="progress-track progress">
                <div class="progress-bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
            <p class="skill-description">{abc.discription}</p>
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

export default Skillsection1
