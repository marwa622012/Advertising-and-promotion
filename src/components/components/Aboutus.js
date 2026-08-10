import Aos from 'aos';
import './Aboutus.css'
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Aboutus(){
    useEffect(() => {
                Aos.init({
                duration: 1000,
                once: true, 
                });
            }, []);
    return(
        <div className='mt-5 pt-5 row me-5 ms-2' data-aos="fade-up">
            <div className='col-12 col-md-5'>
                <img className='about-image' src={require('../images/MTNK Group Site/72572591-d965-4238-a1f5-08bb6948748a.jpg')} alt='img'/>
            </div>
            <div className='col-12 col-md-5 mt-4 mt-md-5 mx-md-5 ps-md-5'>
            <h3 className='over-head  fw-bold'>ABOUT US</h3>
            <p className=' over-para '>Founded by Mohamed Abo El Faddle in 2006, MTNK Group is one of Egypt’s leading advertising companies, known for its high quality and swift execution. Our distinction comes from a continuous commitment to quality and innovation, placing us at the forefront of the industry.
            </p>
            </div>

        </div>
    ) 
}
export default Aboutus;
