import Aos from 'aos';
import './Vission.css'
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Vission(){
    useEffect(() => {
                Aos.init({
                duration: 1000,
                once: true, 
                });
            }, []);
    return(
        <div className='ms-2 ms-md-5 mission mt-5 pt-5 row ps-2' data-aos="fade-up">
            <div className='col-12 col-md-6'>
            <h4 className=' over-head fw-bold'>OUR VISION</h4>
            <p className=' over-para'>Our vision is to lead in providing innovative, geometrically engineered sample catalog display solutions that seamlessly integrate efficiency and creativity, achieving an ideal balance between convenience and cost-effectiveness.
                Through bespoke designs, we aim to elevate the value and quality of our clients' products in a unique and distinguished manner, contributing to the prominence of their brand identity and increased customer engagement.
            </p>
            </div>
            <div className="col-12 col-md-6 mt-4 mt-md-0">
                <img className='about-image2' src={require('../images/MTNK Group Site/ea412b00-6d72-4d42-82f6-c24cccad1da5.jpg')} alt="img"/>
            </div>
        </div>
    )
}
export default Vission
