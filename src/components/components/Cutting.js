import './Cutting.css';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Cutting(){
    useEffect(() => {
            AOS.init({
            duration: 1000,
            once: true, 
            });
        }, []);
    return(
        <div className="row mx-0 my-5" >
            <div className='col-2 col-md-1 mt-5'><img className=' image my-4 ms-0 me-0' data-aos="fade-right" src={require('../images/MTNK Kartela/Bar 1.jpg')}  alt='img'/></div>
            <div className="col-10 col-md-7 mt-5" data-aos="fade-right">
                <h4 className="offset-color mt-5">SAMPLE CUTTING & TRIMMING</h4>
                <p>At our factory, we employ the latest cutting and trimming technologies to ensure high precision and quality in sample catalog production. Using advanced techniques such as laser cutting, CNC machines, and digital cutting, we shape samples with exact dimensions and smooth edges, delivering a professional presentation that enhances the product’s value and appeal.</p>
            </div>
            <div className="col-12 col-md-3 mt-3 mt-md-5" data-aos="fade-left">
                <img  className='img-3 mt-3 ms-md-5' src={require('../images/PNG (1)/PNG/Kartela Site Designs 2.png')} alt='img'/>
            </div>
        </div>
    )
}
export default Cutting;
