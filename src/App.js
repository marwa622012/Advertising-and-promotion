import './App.css';
import "@fontsource/poppins";
import "@fontsource/poppins/400.css"
import "@fontsource/poppins/700.css"
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import  React from 'react';
import Overview from './components/Overview';
import Footer from './components/Footer';
import Aboutus from './components/Aboutus';
import Mission from './components/Mission';
import Vission from './components/Vission';
import Subsidiaries from './components/Subsidiaries';
import Services from './components/Services';
import ScrollToTopButton from './components/Scroll';
import Navkartela from './components/Navkartela';
import Slidekartela from './components/Slidekartela';
// import SliderComponent from './components/Slider';
import Offset from './components/Offset';
import Block from './components/Block';
import Hardcover from './components/Hardcover';
import Cutting from './components/Cutting';
import Production from './components/Production';
import Wood from './components/Wood';
import Flooring from './components/Flooring';
import Fabric from './components/Fabric';
import Stone from './components/Stone';
import Blind from './components/Blind';
import Other from './components/Other';
import Main from './components/Main';
import Logos from './components/Logos';
import MapSection from './components/Map';
import ContactForm from './components/Contactform';
// import SliderComponent from './components/Slider';

function App() {
  return (
    <Router>
    <ScrollToTopButton/>
      <Routes>
      <Route path='/' element={
          <div>
            <Navbar/>
            <Main />
            {/* <SliderComponent/> */}
            <Aboutus/>
            <Logos />
            <Overview />
            <Mission/>
            {/* <Vission /> */}
            {/* <Subsidiaries /> */}
            <Services />
            <MapSection/>
            <ContactForm/>
            <Footer/>
          </div>
        } />
      {/* <Route path='/overview' element={
          <div>
            <Navbar/>
            <Overview />
            <Footer/>
          </div>
        } /> */}
        <Route path='/aboutus' element={
          <div>
            <Navbar />
            <Aboutus/>
            <Overview />
            <Mission/>
            <Vission />
            <Subsidiaries />
            <Footer/>
          </div>
        }/>
        {/* <Route path='/mission' element={
          <div>
            <Navbar/>
            <Mission/>
            <Footer />
          </div>
        }/> */}
        {/* <Route path='/vission' element={
          <div>
            <Navbar/>
            <Vission />
            <Footer />
          </div>
        }/> */}
        {/* <Route path='/Subsidiaries' element={
          <div>
            <Navbar/>
            <Subsidiaries />
            <Footer />
          </div>
        }/> */}
        {/* <Route path='/services' element={
          <div>
            <Navbar/>
            <Services />
            <Footer />
          </div>
        }/> */}
        <Route path='/kartela' element={
          <div>
              <Navkartela/>
              <Slidekartela/>
              <Block/>
              <Offset/>
              <Hardcover />
              <Cutting />
              <Production/>
              <Footer />
          </div>
        }/>
        <Route path='/wood' element={
          <div>
              <Navkartela/>
              <Wood />
          </div>
        }/>
        <Route path='/flooring' element={
          <div>
              <Navkartela/>
              <Flooring />
          </div>
        }/>
        <Route path='/fabric' element={
          <div>
              <Navkartela/>
              <Fabric />
          </div>
        }/>
        <Route path='/stone' element={
          <div>
              <Navkartela/>
              <Stone />
          </div>
        }/>
        <Route path='/blind' element={
          <div>
              <Navkartela/>
              <Blind />
          </div>
        }/>
        <Route path='/other' element={
          <div>
              <Navkartela/>
              <Other />
          </div>
        }/>
      </Routes>
    </Router >
  );
}
<script>
  AOS.init();
</script>
export default App;
