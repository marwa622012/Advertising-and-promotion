import Aos from 'aos';
import './Offset.css';
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Offset(){
    useEffect(() => {
            Aos.init({
            duration: 1000,
            once: true, 
            });
        }, []);
    return(
        <div className='row mx-0 my-5'>
            <div className='col-lg-1 col-2'><img className=' image my-4 ms-0 me-0'data-aos="fade-right" src={require('../images/MTNK Kartela/Bar 1.jpg')} alt='img'/>
            </div>
            <div className='col-lg-4 col-8 'data-aos="fade-right">
                <h4 className='offset-color mt-5 pt-lg-0 pt-5'>OFFSET PREPARING</h4>
                <p>The pre-press stage in offset printing<br/> involves design review, color calibration,<br/> and plate preparation to ensure high-<br/>quality printing.</p>
            </div>
            <div className='col-lg-4 col-10 mt-5 ms-md-5 ps-md-5 ms-2'data-aos="fade-left">
                <h4 className='offset-color fs-md-6 ms-5'>THE OFFSET PRINTING STAGE UTILIZES THE LATEST GLOBAL TECHNOLOGIES</h4>
                <p className='ms-5'>Including smart control systems, waterless printing, UV ink technology, and high-speed machines. With AI integration and digital enhancements, it ensures superior color accuracy, efficiency, and minimal waste, making it the ideal choice for large-scale professional printing.</p>
            </div>
        </div>
    )
}
export default Offset;