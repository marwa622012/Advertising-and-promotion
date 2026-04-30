import Aos from 'aos';
import './Overview.css'
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Overview(){
    useEffect(() => {
                Aos.init({
                duration: 1000,
                once: true, 
                });
            }, []);
    return(
        <div className='mx-md-5  my-5 px-md-5 py-5 row container' data-aos="fade-up">
            <div className="col-6">
            <h6 className='over-head fs-4 fw-bold'>OVERVIEW</h6>
            <p className='over-para'>Founded by Mohamed Abo El Faddle in 2006, MTNK Group is one of Egypt’s leading advertising companies, known for its high quality and swift execution. Our distinction comes from a continuous commitment to quality and innovation, placing us at the forefront of the industry.</p>
            {/* <p className='over-down fw-semibold'>Download Company Profile</p> */}
            </div>
            <div className="col-6">
                <img className='about-image2' src={require('../images/MTNK Group Site/e9fda691-aca5-4ccd-a291-91d1a4cca92c.jpg')} alt="img"/>
            </div>
        </div>
    )
}
export default Overview