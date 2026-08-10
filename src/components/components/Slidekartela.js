import './Slidekartela.css'
function Slidekartela(){
    return(
        <div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
    <div className="carousel-item active">
        <img src={require('../images/New folder (4)/New folder (4)/Kartela Site Designs 1.png')} className="d-block w-100 kartela-2" alt="img"/>
    </div>
    <div className="carousel-item">
        <img src={require('../images/New folder (4)/New folder (4)/Kartela Site Designs 2.png')} className="d-block w-100 kartela-2" alt="img"/>
    </div>
    <div className="carousel-item">
        <img src={require('../images/New folder (4)/New folder (4)/Kartela Site Designs 3.png')} className="d-block w-100 kartela-2" alt="img"/>
    </div>
    <div className="carousel-item">
        <img src={require('../images/New folder (4)/New folder (4)/Kartela Site Designs 4.png')} className="d-block w-100 kartela-2" alt="img"/>
    </div>
    <div className="carousel-item">
        <img src={require('../images/New folder (4)/New folder (4)/Kartela Site Designs 5.png')} className="d-block w-100 kartela-2" alt="img"/>
    </div>
    <div className="carousel-item">
        <img src={require('../images/New folder (4)/New folder (4)/Kartela Site Designs 6.png')} className="d-block w-100 kartela-2" alt="img"/>
    </div>
</div>
<button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
</button>
<button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
</button>
</div>
    )
}
export default Slidekartela