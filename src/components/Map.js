import './Map.css'
const Mapsection = () => {
    return (
    <div className="w-full mx-5 mt-5 map">
        <h1>Contact Us</h1>
        <iframe
        src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3451.3839862664!2d31.33913417555627!3d30.11182397488976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDA2JzQyLjYiTiAzMcKwMjAnMzAuMiJF!5e0!3m2!1sen!2seg!4v1745950667293!5m2!1sen!2seg"
        width="95%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Company Location"
        ></iframe>
    </div>
    );
};

export default Mapsection;

