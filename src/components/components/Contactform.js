import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './Contactform.css';
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
const ContactForm = () => {
    return (
    <div className='row form mx-0'>
        <div className='col-2 col-md-1 fs-2 pe-0'>
        <FontAwesomeIcon className='mb-5' icon={faLocationDot} /><br/>
        <FontAwesomeIcon className='mb-5' icon={faPhone} /><br/> 
        <FontAwesomeIcon className='mb-5' icon={faEnvelope} />
        </div>
        <div className='col-10 col-md-3 ps-0'>
            <h5 className='mb-4 mb-md-5'>6 El sheiekh Mohamed Salama St, El Hejaz St, Heliopolis, Cairo</h5>
            <h4 className='mb-4 mb-md-5'>+2 02 2634 4175</h4>
            <h4>fd.nk@adv.com</h4>
        </div>
        <form
        action="https://formspree.io/f/mwkjanvy"
        method="POST"
        className="col-12 col-md-7 mt-4 mt-md-0">
        <input type="text" name="name" placeholder="Name" required className="w-100 mb-3 p-2 rounded border" />
        <input type="email" name="email" placeholder="Email" required className="w-100 mb-3 p-2 rounded border" />
        <textarea name="message" placeholder="Message" required className="w-100 mb-3 p-2 rounded border message" ></textarea>
        <button type="submit" className="p-2 border submit" >Send</button>
    </form>
    </div>
    );
};

export default ContactForm;
