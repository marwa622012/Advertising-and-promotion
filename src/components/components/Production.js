import './Production.css';
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Production(){
    useEffect(() => {
        AOS.init({
        duration: 1000,
        once: true, 
        });
    }, []);
    return(
        <div className='row mx-0'>
            <div className='col-2 col-md-1'><img className=' image my-4 ms-0 me-0' data-aos="fade-right" src={require('../images/MTNK Kartela/Bar 1.jpg')} alt='img'/></div>
            <div className='col-10 col-md-7 mt-5' data-aos="fade-right">
                <h4 className='offset-color'>SEAMLESS MANUFACTURING & INTEGRATED PRODUCTION</h4>
                <p>We craft every stage from design and printing to binding, cutting, and assembly using our advanced robotics, ensuring the highest levels of precision, efficiency, and cost-effectiveness. In our fully integrated, high-tech facility, we oversee every detail from A to Z to achieve perfection in quality.</p>
            </div>
            <div className='col-12 col-md-2 mt-3 mt-md-0' data-aos="fade-left">
                <img  className='img-4' src={require('../images/PNG (1)/PNG/Kartela Site Designs 7.png')} alt='img'/>
            </div>
            <div><img className=' w-100 h-100 position-relative' src={require('../images/MTNK Kartela/block.jpeg')} alt='img'/></div>
        </div>
    )
}

export default Production
