import './Footer.css'
import { Link, useLocation } from 'react-router-dom';
function Footer(){
    const location = useLocation(); 
    let background = 'rgb(36, 36, 36)';
let color = 'white';
if (location.pathname === '/kartela') {
    background = 'rgb(36, 36, 36)';
    color = 'white';
}else if (location.pathname === '/') {
    background = 'rgb(36, 36, 36)';
    color = 'white';
}
    return(
        <div className='row mx-0 footer mt-5 pt-5 px-5'  style={{ background, color }}>
            <div className='col-xl-2 col-lg-6 col-12'>
                <span><img className='footer-img ms-0' src={require('../images/MTNK Group Site/logos/MTNK Group white logo.png')} alt='img'/></span>
            </div>
            <div className='col-xl-2 col-lg-6 col-10 ps-0 ms-lg-0 ms-5 pt-2 '>
                <p className='pb-0 mb-0'>"Creativity that lasts...</p>
                <p className='ps-5 pt-0 mt-0'>Quality that Rises"</p>
            </div>
            {/* <div className='col-xl-2 col-lg-6 col-12 my-lg-0 my-5'>
                <h6>COMPANY</h6>
                <p><li><Link style={{ color }} className=" link-underline link-underline-opacity-0" to="/overview">OVER VIEW</Link></li></p>
                <p><li><Link style={{ color }} className=" link-underline link-underline-opacity-0" to="/aboutus">ABOUT US</Link></li></p>
                <p><li><Link style={{ color }} className=" link-underline link-underline-opacity-0" to="/mission">MISSION</Link></li></p>
                <p><li><Link style={{ color }} className=" link-underline link-underline-opacity-0" to="/vision">VISION</Link></li></p>
            </div> */}
            <div className='col-xl-3 col-lg-6 col-12 mb-lg-0 mb-5'>
                <h6 className=''>OUR SERVICES</h6>
                <p><li><Link className=" link-underline link-underline-opacity-0 text-white" to="/kartela">MTNK KARTELA</Link></li></p>
                <p className=''>NK ADVERTISING SERVICES</p>
                <p className=''>NK WORKSHOP</p>
                <p className=''>NK MEDVERISE</p>
                <p className=''>NK UNIFORM</p>
                <p className=''>NK ELK BAG HOUSE</p>
            </div>
            <div className='col-xl-3 col-lg-6 col-12 mb-5'>
                <h6 className='pb-2 '>SUBSIDIARIES</h6>
                <h6 className='pb-2 '>MEDIA CENTER</h6>
                <h6 className=' '>OUR CLIENTS</h6>
                <h6 className=' '><Link className='link-underline link-underline-opacity-0 text-white' to='/aboutus'>ABOUT US</Link></h6>
            </div>
            <div className='col-xl-2 col-lg-6 col-12 mb-5'>
                <input type='text' placeholder='search'/>
            </div>
            <p className='rights mt-5 '>2025 MTNK GROUP.All Rights Reserved.</p>
        </div>
        
    )    
}
export default Footer;
