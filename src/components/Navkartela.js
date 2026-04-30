import { Link } from 'react-router-dom';
import './Navkartela.css'
function Navkartela(){
    return(
        <nav className="navbar navo navbar-expand-xl">
        <div className="container-fluid ">
        <img className='logo-2 me-lg-5 pe-lg-5' src={require('../images/MTNK Kartela/Swatch Display Designs 8.png')} alt='img'/>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
        </button>
        <h6 className='nav-para d-none d-lg-block'>Creativity That Lasts...Quality That Rises</h6>
        <div className="collapse navbar-collapse ms-lg-5 ps-lg-5" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
                <Link className="nav-link nav-2 aNamective" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link nav-2 aNamective" aria-current="page" to="/aboutus">About Us</Link>
            </li>
            {/* <li className="nav-item dropdown">
                <Link className="nav-link nav-2 dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Company
                </Link>
                <ul className="dropdown-menu deep-2">
                <li><Link className="dropdown-item text-dark" to="/overview">OVER VIEW</Link></li>
                <li><Link className="dropdown-item text-dark" to="/aboutus">ABOUT US</Link></li>
                <li><Link className="dropdown-item text-dark" to="/mission">MISSION</Link></li>
                <li><Link className="dropdown-item text-dark" to="/vission">VISSION</Link></li>
                <li><Link className="dropdown-item text-dark" to="/subsidiaries">SUBSIDIARIES</Link></li>
                <li><Link className="dropdown-item text-dark" to="/services">OUR SERVICES</Link></li>
                </ul>
            </li> */}
            <li className="nav-item dropdown">
                <Link className="nav-link nav-2 dropdown-toggle " to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                OUR SERVICES
                </Link>
                <ul className="dropdown-menu deep-2">
                <li><Link className="dropdown-item" to="/kartela">MTNK KARTELA</Link></li>
                <li><Link className="dropdown-item" to="#">NK ADVERTISING SERVICES</Link></li>
                <li><Link className="dropdown-item" to="#">NK WORKSHOP</Link></li>
                <li><Link className="dropdown-item" to="#">NK MEDVERTISE</Link></li>
                <li><Link className="dropdown-item" to="#">NK BRANDING STODIO</Link></li>
                <li><Link className="dropdown-item" to="#">NK UNIFORM MANUFACTURING</Link></li>
                <li><Link className="dropdown-item" to="#">NK ELK BAG HOUSE</Link></li>
                </ul>
            </li>
            <li className="nav-item dropdown">
                <Link className="nav-link nav-2 dropdown-toggle " to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                PRODUCTS TYPES
                </Link>
                <ul className="dropdown-menu deep-2">
                <li><Link className="dropdown-item" to="/wood">WOOD DISPLAY SOLUTIONS</Link></li>
                <li><Link className="dropdown-item" to="/flooring">FLOORING DISPLAY SOLUTIONS</Link></li>
                <li><Link className="dropdown-item" to="/stone">STONES & SURFACES DISPLAY SOLUTIONS</Link></li>
                <li><Link className="dropdown-item" to="/fabric">FABRIC & TEXTILE DISPLAY SOLUTIONS</Link></li>
                <li><Link className="dropdown-item" to="/fabric">SOFT MATERIALS DISPLAY SOLUTIONS</Link></li>
                <li><Link className="dropdown-item" to="/blind">BLINDS & PROFILE DISPLAY SOLUTIONS</Link></li>
                <li><Link className="dropdown-item" to="/other">OTHER DISPLAY SOLUTIONS</Link></li>
                </ul>
            </li>
            <li className="nav-item dropdown">
                <Link className="nav-link nav-2 dropdown-toggle " to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                GALLERY
                </Link>
                <ul className="dropdown-menu deep-2">
                <li><Link className="dropdown-item" to="/kartela">WOOD DISPLAY</Link></li>
                <li><Link className="dropdown-item" to="#">FLOORING DISPLAY</Link></li>
                <li><Link className="dropdown-item" to="#">STONES & SURFACES DISPLAY</Link></li>
                <li><Link className="dropdown-item" to="#">FABRIC & TEXTILE DISPLAY</Link></li>
                <li><Link className="dropdown-item" to="#">SOFT MATERIALS DISPLAY</Link></li>
                <li><Link className="dropdown-item" to="#">BLINDS & PROFILE DISPLAY</Link></li>
                <li><Link className="dropdown-item" to="#">OTHER DISPLAY</Link></li>
                </ul>
            </li>
            <li className="nav-item">
                <Link className="nav-link nav-2" aria-disabled="true">CONTACT</Link>
            </li>
            </ul>
            {/* <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            </form> */}
        </div>
        </div>
    </nav>
    )
}
export default Navkartela;