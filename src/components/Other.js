import './Other.css';
function Other (){
    return(
        <div>
        <div className='ms-xl-5 ps-xl-4 '><h3 class='offset-color ms-5 mt-4 mb-3 ps-5'>OTHER DISPLAY</h3></div>
        <div className='d-flex flex-wrap wooden mb-5'>
            <div className='mx-3'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/6-OTHER CRAFT/1.png')} alt='img'/>
                <p>Aluminum Profile</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/6-OTHER CRAFT/2.png')} alt='img'/>
                <p>Faux Wood</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/6-OTHER CRAFT/3.png')} alt='img'/>
                <p>Wallpaper</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/6-OTHER CRAFT/4.png')} alt='img'/>
                <p>External Coating</p>
            </div>
            <div className='mx-3'>
                <img className='wood' src={require('../images/MTNK Kartela/image/6-OTHER CRAFT/5.png')} alt='img'/>
                <p>Glass</p>
            </div>
            <div className='mx-3'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/6-OTHER CRAFT/6.png')} alt='img'/>
                <p>ACP</p>
            </div>
            <div className='mx-3 mt-0'>
                <img className='wood-1' src={require('../images/MTNK Kartela/image/6-OTHER CRAFT/7.png')} alt='img'/>
                <p>Poly Carbonate</p>
            </div>
        </div>
        <div>
            <img className=' w-100 mx-0' src={require('../images/PNG (1)/PNG/WhatsApp Image 2025-03-26 at 4.21.19 AM.jpeg')} alt='img'/>
        </div>
    </div>
    )
}
export default Other;