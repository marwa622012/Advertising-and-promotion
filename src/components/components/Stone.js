import './Stone.css';
function Stone(){
    return(
        <div>
        <div className='ms-lg-5 ps-lg-3 ms-2'><h3 class='offset-color ms-lg-5 ps-lg-5 mt-3'>STONES & SURFACES CRAFT</h3></div>
        <div className='d-flex flex-wrap wooden stones'>
            <div className='mx-3'>
                <img className='stone' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/1.png')} alt='img'/>
                <p>Marble</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/2.png')} alt='img'/>
                <p>Granite</p>
            </div>
            <div className='mx-3'>
                <img className='stone' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/3.png')} alt='img'/>
                <p>Compact</p>
            </div>
            <div className='mx-3'>
                <img className='stone' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/4.png')} alt='img'/>
                <p>Corian</p>
            </div>
            <div className='mx-3'>
                <img className='stone' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/5.png')} alt='img'/>
                <p>Quartz</p>
            </div>
            <div className='mx-3'>
                <img className='stone' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/6.png')} alt='img'/>
                <p>Mosaic</p>
            </div>
            <div className='mx-3'>
                <img className='stone' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/7.png')} alt='img'/>
                <p>Ceramic</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/8.png')} alt='img'/>
                <p>Stone</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/3-STONES & SURFACES CRAFT/9.png')} alt='img'/>
                <p>Landscape</p>
            </div>
        </div>
        <div>
            <img className=' w-100 mx-0' src={require('../images/PNG (1)/PNG/WhatsApp Image 2025-03-26 at 4.21.19 AM.jpeg')} alt='img'/>
        </div>
    </div>
    )
}
export default Stone;