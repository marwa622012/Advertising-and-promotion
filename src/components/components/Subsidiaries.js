import Aos from 'aos';
import './Subsidiaries.css'
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Subsidiaries() {
    useEffect(() => {
                Aos.init({
                duration: 1000,
                once: true, 
                });
            }, []);
    return(
        <div className=' mission mt-5 pt-5 ms-2 ms-md-3 row' data-aos="fade-up"> 
            <div className='col-12 col-md-6'>
                <img className='about-image' src={require('../images/MTNK Group Site/72572591-d965-4238-a1f5-08bb6948748a.jpg')} alt='img' />
            </div>
            <div className='col-12 col-md-6 mt-4 mt-md-0'>
            <h2 className='over-head fw-bold mt-md-5'>THESE SUBSIDIARIES INCLUDE:</h2>
            <h5>MTNK Kartela<span className='fw-light'>(swatches & samples display)</span></h5>
            <h5>Nk Advertising Services<span className='fw-light'>(provides small and medium companies with professional marketing tools at acceptable costs)</span></h5>
            <h5>Nk Workshop<span className='fw-light'>(advertising industry)</span></h5>
            <h5>Nk Uniform<span className='fw-light'>(specialized in uniform production and design)</span></h5>
            <h5>Nk Elk Bag House<span className='fw-light'>(specialized in advertising bags production and design)</span></h5>
            </div>
        </div>
    )
}
export default Subsidiaries;
