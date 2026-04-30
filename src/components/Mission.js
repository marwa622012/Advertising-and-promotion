import Aos from 'aos';
import './Mission.css'
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Mission(){
    useEffect(() => {
                Aos.init({
                duration: 1000,
                once: true, 
                });
            }, []);
    return(
        <div className='my-5 row mx-5 ps-5'data-aos="fade-up">
        <div className='col-6 header'>
        <h4 className='over-head fw-bold'>OUR MISSION</h4>
        <p className='over-para'>Our mission is to innovate and design geometrically engineered sample catalog display solutions that seamlessly blend efficiency and creativity, achieving an ideal balance between convenience and cost-effectiveness. Through bespoke designs, we strive to enhance the value and quality of our clients' products in a unique and distinguished manner.</p>
        </div>
        <div className="col-5 ms-5 ps-5">
                <img className='about-imagee ms-3' src={require('../images/MTNK Group Site/81b2bfa9-bae1-4f99-8ded-d5cd82a73b86.jpg')} alt="img"/>
            </div>
        </div>
    )
}
export default Mission;