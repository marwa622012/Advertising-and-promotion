import './Main.css';

function Main(){
    
    return(
        
        <div className="main w-100">
            <img className='main-image ' src={require('../images/MTNK Group Site/hero-bg (2).jpg')} alt='img'/>
            <div className=' shadow top-0 w-100 h-100 position-absolute'></div>
            <div className='position-absolute main-word '>
                <h1 className='text-white fw-bold main-words'>Powerful Digital Solutions<br/> With MTNK GROUP</h1>
                <h6 className='text-white  fw-bold'>Creativity that lasts Quality that Rises</h6>
            </div>
        </div>
    )
}
export default Main;