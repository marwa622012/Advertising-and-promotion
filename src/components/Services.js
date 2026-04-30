import Aos from 'aos';
import './Servies.css'
import "aos/dist/aos.css";
import { useEffect } from 'react';
function Services(){
    useEffect(() => {
                Aos.init({
                duration: 1000,
                once: true, 
                });
            }, []);
    return (
        <div>
                    {/* <h3 className='ms-lg-5 ms-2 mt-5  text-center m-0'>OUR SERVICES</h3> */}
            <div className='row mx-5 'data-aos="fade-up">
                <h1 className='mt-5 text-center'> Services </h1>
            <div className='col-lg-4 col-md-6 col-12'>
                <div className='my-5 service'>
                    <span><img className='kartela  mt-0' src={require('../images/MTNK Group Site/Logos PNG (1)/Logos PNG/MTNK Kartela.png')} alt='img' /></span>
                    <p className=' mt-3 fw-semibold'>At MTNK KARTELA, we innovate and design geometrically engineered Swatches & Samples display catalogs that seamlessly integrate efficiency and innovation, striking the perfect balance between convenience and cost-effectiveness while elevating the product’s value and quality in a unique and distinguished manner.</p>
                    <div className='icons d-flex'>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/facebook.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/instagram.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/youtube.png')} alt='img'/>
                    </div>
                </div>
                <div className='my-5 service pt-5'>
                    <span><img className='med ' src={require('../images/MTNK Group Site/Logos (1)/New folder/5- NK medvrtise logo.png')} alt='img' /></span>
                    <p className=' mt-3 fw-semibold'>At NK MEDVERISE, we specialize in providing advertising and marketing solutions for the medical sector. We help hospitals, clinics, laboratories, radiology centers, and pharmaceutical companies enhance their presence both digitally and physically through innovative and professional marketing strategies.</p>
                    <div className='icons d-flex'>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/facebook.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/instagram.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/youtube.png')} alt='img'/>
                    </div>
                </div>
                <div className='my-5 pt-5 service'>
                    <span><img className='kartela ' src={require('../images/MTNK Group Site/Logos (1)/New folder/8- Elk logo.png')} alt='img' /></span>
                    <p className=' mt-3 fw-semibold'>At ELK BAG HOUSE, manufacturing bags for advertising is a powerful marketing strategy that helps brands increase visibility while providing customers with a practical product. Here’s a breakdown of how bags can be used for advertising and key considerations for their production.</p>
                    <div className='icons d-flex'>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/facebook.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/instagram.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/youtube.png')} alt='img'/>
                    </div>
                </div>
            </div>
            <div className='col-lg-4 col-md-6 col-12'>
            <div className='my-5 service'>
                    <span><img className='kartela ' src={require('../images/MTNK Group Site/Logos (1)/New folder/3- NK Advertising logo.png')} alt='img' /></span>
                    <p className=' mt-3 fw-semibold'>At NK ADVERTISING SERVICES, we are passionate about bringing ideas to life through high-quality printing solutions. With years of expertise in the industry, we specialize in professional printing, branding, and custom packaging to meet the unique needs of businesses and individuals alike.</p>
                    <div className='icons d-flex'>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/facebook.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/instagram.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/youtube.png')} alt='img'/>
                    </div>
                </div>
                <div className='my-5 service pt-5'>
                    <span><img className='brand ' src={require('../images/MTNK Group Site/Logos (1)/New folder/6- NK Branding studio logo.png')} alt='img' /></span>
                    <p className=' mt-3 fw-semibold'>At NK WORKSHOP, we provide innovative advertising solutions to enhance your brand’s visibility and attract customers with high-quality advertising signs tailored to various needs and industries.</p>
                    <div className='icons d-flex'>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/facebook.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/instagram.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/youtube.png')} alt='img'/>
                    </div>
                </div>
            </div>
            <div className='col-lg-4 col-md-6 col-12'>
            <div className='my-5 service'>
                    <span><img className='kartela ' src={require('../images/MTNK Group Site/Logos (1)/New folder/4- NK workshop logo.png')} alt='img' /></span>
                    <p className=' mt-3 fw-semibold'>At NK WORKSHOP, we provide innovative advertising solutions to enhance your brand’s visibility and attract customers with high-quality advertising signs tailored to various needs and industries.</p>
                    <div className='icons d-flex'>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/facebook.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/instagram.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/youtube.png')} alt='img'/>
                    </div>
                </div>
                <div className='my-5 service pt-5' >
                    <span><img className='med ' src={require('../images/MTNK Group Site/Logos PNG (1)//Logos PNG/NK Manufacturing.png')} alt='img' /></span>
                    <p className=' fw-semibold mt-3'>At NK WORKSHOP, we provide innovative advertising solutions to enhance your brand’s visibility and attract customers with high-quality advertising signs tailored to various needs and industries.</p>
                    <div className='icons d-flex'>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/facebook.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/instagram.png')} alt='img'/>
                        <img className='icon me-2' src={require('../images/MTNK Group Site/Logos (1)/New folder/youtube.png')} alt='img'/>
                    </div>
                </div>
            </div>
        </div>
        </div>
    )
}
export default Services