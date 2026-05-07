import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

import data from "../components/data/Slidercarddata";

function Slidercard() {
  return (
    <>
      <section
        id="testimonials"
        className="testimonials section light-background"
      >
        <div className="container" >
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            slidesPerView={"auto"}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            coverflowEffect={{
              rotate: 20,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: true,
            }}
            navigation={true}
            modules={[EffectCoverflow, Navigation, Autoplay]}
            className="mySwiper"
          >
            {data.map((abc, index) => (
              <SwiperSlide
                key={index}
                style={{ width: "350px", height:"380px" }}
              >
                <div className="testimonial-item">
                  <div className="testimonial-header">
                    <img
                      src={abc.image}
                      alt="Client"
                      className="img-fluid"
                      loading="lazy"
                    />

                    <div className="rating">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>

                  <div className="testimonial-body">
                    <p>{abc.description}</p>
                  </div>

                  <div className="testimonial-footer">
                    <h5>{abc.name}</h5>
                    <span>{abc.stream}</span>

                    <div className="quote-icon">
                      <i className="bi bi-chat-quote-fill"></i>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}

export default Slidercard;