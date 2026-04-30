import './Flooring.css';
function Flooring(){
    return(
        <div>
        <div className='ms-3'><h3 class='offset-color ms-lg-5 ms-3 my-5 ps-lg-5 ps-0'>FLOORING CRAFT</h3></div>
        <div className='d-flex flex-wrap floor my-5'>
            <div className='mx-3'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/2-FLOORING CRAFT/1.png')} alt='img'/>
                <p className='pt-2'>Engineering</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/2-FLOORING CRAFT/2.png')} alt='img'/>
                <p>HDF</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/2-FLOORING CRAFT/3.png')} alt='img'/>
                <p>LVT & Vinyl</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/2-FLOORING CRAFT/4.png')} alt='img'/>
                <p>SPC</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/2-FLOORING CRAFT/5.png')} alt='img'/>
                <p>PS & WPC</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/2-FLOORING CRAFT/6.png')} alt='img'/>
                <p>Skirting Profile</p>
            </div>
            <div className='mx-3 mt-0'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/2-FLOORING CRAFT/7.png')} alt='img'/>
                <p>Artificial Grass</p>
            </div>
        </div>
        <div>
            <img className='mt-5 pt-5 w-100 mx-0' src={require('../images/PNG (1)/PNG/WhatsApp Image 2025-03-26 at 4.21.19 AM.jpeg')} alt='img'/>
        </div>
    </div>
    )
}
export default Flooring