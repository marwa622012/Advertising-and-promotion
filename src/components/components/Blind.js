import './Blind.css';
function Blind(){
    return(
        <div>
        <div className='ms-5 ps-3'><h3 class='offset-color ms-5 ps-5 pt-4'>BLINDS & PROFILE CRAFT</h3></div>
        <div className='d-flex flex-wrap wooden my-4'>
            <div className='mx-3'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/5-BLINDS & SUTTER PROFILE CRAFT/1.png')} alt='img'/>
                <p>Panel & Veneer</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/5-BLINDS & SUTTER PROFILE CRAFT/2.png')} alt='img'/>
                <p>Shutter Profile</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/5-BLINDS & SUTTER PROFILE CRAFT/3.png')} alt='img'/>
                <p>Aluminum</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/5-BLINDS & SUTTER PROFILE CRAFT/4.png')} alt='img'/>
                <p>Vinyl</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/5-BLINDS & SUTTER PROFILE CRAFT/5.png')} alt='img'/>
                <p>WPC</p>
            </div>
            <div className='mx-3'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/5-BLINDS & SUTTER PROFILE CRAFT/6.png')} alt='img'/>
                <p>PVC</p>
            </div>
            <div className='mx-3 mt-0'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/5-BLINDS & SUTTER PROFILE CRAFT/7.png')} alt='img'/>
                <p>PVC Profile</p>
            </div>
        </div>
        <div>
            <img className=' w-100 mx-0' src={require('../images/PNG (1)/PNG/WhatsApp Image 2025-03-26 at 4.21.19 AM.jpeg')} alt='img'/>
        </div>
    </div>
    )
}
export default Blind