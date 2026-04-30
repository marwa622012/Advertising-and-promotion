import Aos from 'aos';
import './Hardcover.css';
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Hardcover(){
    useEffect(() => {
            Aos.init({
            duration: 1000,
            once: true, 
            });
        }, []);
    return(
        <div className='row mx-0'>
            <div className='col-lg-1 col-2 pt-3'><img className=' image my-4 ms-0 me-0 h-100'data-aos="fade-right" src={require('../images/MTNK Kartela/Bar 1.jpg')} alt='img'/></div>
            <div className='col-lg-4 col-10'data-aos="fade-right">
                <h4 className='offset-color mt-5'>AUTOMATIC HARDCOVER BINDING LINE FOR SAMPLE CATALOGS</h4>
                <p>This automated line is designed to produce high<br/>-quality, durable sample catalogs for various <br/>materials such as Fabrics, Natural And Engineered<br/> Wood, Melamine, Laminated Board, MDF, Chipboard,<br/> Plywood, Flooring Materials, HDF, Stones, Marble,<br/> Granite, Quartz, Corian, Curtains, Artificial Grass, Glass,<br/> Aluminum Profiles, PVC, And A Wide Range<br/> Of Industrial Materials.</p>
            </div>
            <div className='col-lg-6 col-10 mt-5 ms-lg-5 ps-lg-5'data-aos="fade-left">
                <p className='mt-5 pt-3 ps-5 '>Making it ideal for professional presentations.<br/> It ensures precise sample arrangement and<br/> attachment, with fast and efficient production, along<br/> with support for embossed printing and protective<br/> packaging to maintain a premium and durable<br/> finish.</p>
            </div>
        </div>
    )
}
export default Hardcover