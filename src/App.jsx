import {Routes,Route} from "react-router-dom";

import HomePage from "./landing-page/Home/HomePage";
import Signup from "./landing-page/Signup/SignUp";
import Product from "./landing-page/Product/productTab";
import  Pricing from "./landing-page/pricing/PricingPage";
import Supports from "./landing-page/supports/SupportPage";
import Navbar from "./landing-page/Navber";
import Footer from "./landing-page/Footer";
import About from "./landing-page/About/AboutPage";
import Found from "./landing-page/NotFound";

function App(){
  return(
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Signup" element={<Signup/>}/>
      <Route path="/Product" element={<Product/>}/>
      <Route path="/Pricing" element={<Pricing/>}/>
      <Route path="/Supports" element={<Supports/>}/>
      <Route path="*" element={<Found/>}/>
    </Routes>
    <Footer/>
    </>
  )
}
export default App;