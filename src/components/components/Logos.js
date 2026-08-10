import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';
import './Logos.css';
import logo1 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/MTNK Group.png';
import logo2 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/MTNK Kartela.png';
import logo3 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/NK Advertising Services.png';
import logo4 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/NK Branding Studio.png';
import logo5 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/NK Manufacturing.png';
import logo6 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/NK Medvrtise.png';
import logo7 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/NK Work Shop.png';
import logo8 from '../images/MTNK Group Site/Logos PNG (1)/Logos PNG/Elk Bag House.png';

const logos = [
{ src: logo1, width: '9vw', height: '9vh' },
{ src: logo2, width: '7vw', height: '12vh' },
{ src: logo3, width: '7vw', height: '12vh' },
{ src: logo4, width: '7vw', height: '9vh' },
{ src: logo5, width: '7vw', height: '9vh' },
{ src: logo6, width: '7vw', height: '9vh' },
{ src: logo7, width: '7vw', height: '9vh' },
{ src: logo8, width: '7vw', height: '9vh' }
];

export default function Logos() {
    return (
    <div className="bg-gray-100 py-5 my-5 logos">
        <Swiper
        slidesPerView={6}
        spaceBetween={30}
        loop={true}
        autoplay={{ delay: 0, disableOnInteraction: false }}
        speed={3000}
        modules={[Autoplay]}
        breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 15 },
            576: { slidesPerView: 3, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 25 },
            1200: { slidesPerView: 6, spaceBetween: 30 },
        }}
    >
        {logos.map((logos, index) => (
        <SwiperSlide key={index}>
            <img
            src={logos.src}
            alt={`logo-${index}`}
            className="mx-auto max-h-16 object-contain logo-icon"
            />
        </SwiperSlide>
        ))}
    </Swiper>
    </div>
);
}
