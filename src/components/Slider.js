import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import {  Autoplay } from "swiper/modules"

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Slider.css"; 
import slide1 from "../images/MTNK Group Site/Logos (1)/New folder/1- MTNK Group logo.png";
import slide2 from "../images/MTNK Group Site/Logos (1)/New folder/2- MTNK Kartela logo.png";
import slide3 from "../images/MTNK Group Site/Logos (1)/New folder/3- NK Advertising logo.png";
import slide4 from "../images/MTNK Group Site/Logos (1)/New folder/4- NK workshop logo.png";
import slide5 from "../images/MTNK Group Site/Logos (1)/New folder/5- NK medvrtise logo.png";
import slide6 from "../images/MTNK Group Site/Logos (1)/New folder/6- NK Branding studio logo.png";
import slide7 from "../images/MTNK Group Site/Logos (1)/New folder/7- nk uniform logo.png";
import slide8 from "../images/MTNK Group Site/Logos (1)/New folder/8- Elk logo.png";

const images = [slide1, slide2, slide3, slide4,slide5, slide6, slide7,slide8];
const SliderComponent = () => {
return (
    <div className="slider-container">
    <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
        }}
        
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        modules={[EffectCoverflow, Navigation, Pagination,Autoplay]}
        loop={true}
        className="mySwiper"
    >
        
        {images.map((image, index) => (
        <SwiperSlide key={index} className="slide-1">
            <img src={image} alt={`Slide-1 ${index + 1}`} className="slide-image" />
        </SwiperSlide>
        ))}
    </Swiper>

    </div>
);
};

export default SliderComponent;
