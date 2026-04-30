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
        <div className=' mt-5 pt-5 row me-5 ms-2'data-aos="fade-up">
            <div className='col-5'>
                <img  className='about-image'src={require('../images/MTNK Group Site/72572591-d965-4238-a1f5-08bb6948748a.jpg')} alt='img'/>
            </div>
            <div className='col-5 mt-5 mx-5 ps-5'>
            <h3 className='over-head  fw-bold'>ABOUT US</h3>
            <p className=' over-para '>Founded by Mohamed Abo El Faddle in 2006, MTNK Group is one of Egypt’s leading advertising companies, known for its high quality and swift execution. Our distinction comes from a continuous commitment to quality and innovation, placing us at the forefront of the industry.
                {/* At M.T.N.K Group, we blend creativity with cutting-edge technology to bring bold ideas to life. With years of innovation and leadership in Egypt and the Arab world, we turn visions into global success stories. Through our network of subsidiaries and partners, we deliver seamless, high-quality advertising solutions.

Why Choose Us?

Creative campaigns powered by the latest tech

End-to-end solutions from concept to execution

Expert team dedicated to your brand’s success

Let’s create your brand’s next great story—together. */}
            </p>
            </div>

        </div>
    ) 
}
export default Aboutus;