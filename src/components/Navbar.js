import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return(
        <nav className="navbar nav navbar-expand-xl">
    <div className="container-fluid ">
    <img className='logo me-lg-5 pe-lg-5' src={require('../images/MTNK Group Site/logos/MTNK Group white logo.png')} alt='img'/>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
    </button>
    <h6 className='nav-para'>Creativity That Lasts...Quality That Rises</h6>
    <div className="collapse navbar-collapse ms-lg-5 ps-lg-5" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
            <Link className="nav-link nav-1 aNamective" aria-current="page" to="/">Home</Link>
        </li>
        {/* <li className="nav-item">
            <Link className="nav-link nav-1 aNamective" aria-current="page" to="/aboutus">About Us</Link>
        </li> */}
        {/* <li className="nav-item dropdown">
            <Link className="nav-link nav-1 dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Company
            </Link>
            <ul className="dropdown-menu deep">
            <li><Link className="dropdown-item text-dark" to="/overview">OVER VIEW</Link></li>
            <li><Link className="dropdown-item text-dark" to="/aboutus">ABOUT US</Link></li>
            <li><Link className="dropdown-item text-dark" to="/mission">MISSION</Link></li>
            <li><Link className="dropdown-item text-dark" to="/vision">VISION</Link></li>
            <li><Link className="dropdown-item text-dark" to="/subsidiaries">SUBSIDIARIES</Link></li>
            <li><Link className="dropdown-item text-dark" to="/services">OUR SERVICES</Link></li>
            </ul>
        </li> */}
        <li className="nav-item dropdown">
            <Link className="nav-link nav-1 dropdown-toggle " to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            OUR SERVICES
            </Link>
            <ul className="dropdown-menu deep">
            <li><Link className="dropdown-item text-dark" to="/kartela">MTNK KARTELA</Link></li>
            <li><Link className="dropdown-item text-dark" to="#">NK ADVERTISING SERVICES</Link></li>
            <li><Link className="dropdown-item text-dark" to="#">NK WORKSHOP</Link></li>
            <li><Link className="dropdown-item text-dark" to="#">NK MEDVERTISE</Link></li>
            <li><Link className="dropdown-item text-dark" to="#">NK BRANDING STODIO</Link></li>
            <li><Link className="dropdown-item text-dark" to="#">NK UNIFORM MANUFACTURING</Link></li>
            <li><Link className="dropdown-item text-dark" to="#">NK ELK BAG HOUSE</Link></li>
            </ul>
        </li>
        <li className="nav-item">
            <Link className="nav-link nav-1 aNamective" aria-current="page" to="#">MEDIA CENTER</Link>
        </li>
        <li className="nav-item">
            <Link className="nav-link nav-1 " to="#">OUR CLIENTS</Link>
        </li>
        <li className="nav-item">
            <Link className="nav-link nav-1 disabled" aria-disabled="true">CONTACT</Link>
        </li>
        </ul>
        <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        </form>
    </div>
    </div>
</nav>
    )
}
export default Navbar;