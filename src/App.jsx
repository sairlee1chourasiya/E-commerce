import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Hero from './Components/Gallary/Hero'
import Home from './Components/Home/Home'
import Contact from './Components/Contact/Contact'
import About from './Components/About/About'
import Shop from './Components/Shop/Shop';
import NavbarLayout from './Components/Layout/NavbarLayout';
import Login from './Components/Header/Login';
import Signin from './Components/Header/Signin';
import Terms from './Components/Legal & Policies/TermsConditions';
import PrivacyTerms from './Components/Privacy Policy/PrivacyPolicy';
import RefundPolicy from './Components/Legal & Policies/RefundPolicy';
import CancellationPolicy from './Components/Legal & Policies/CancellationPolicy';
import Foundation from './Components/Legal & Policies/Foundation';
import ShippingPolicy from './Components/Legal & Policies/ShippingPolicy';
import ReturnsPolicy from './Components/Legal & Policies/ReturnsPolicy';
import Photos from './Components/Legal & Policies/Photos';
import Openimage from './Components/Legal & Policies/Openimage';
import Gallery from './Components/Legal & Policies/Gallery';

import ProductDetails from './Components/Home/ProductDetails';
import GallearyDetails from './Components/Shop/Gallarydetails';
import ShopCard from './Components/Home/ShopCard';






function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <Routes>



       <Route path="/home" element={<NavbarLayout screen={<Home />} />} />
        <Route path="/navbarlayout" element={<NavbarLayout/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signin" element={<Signin/>}/>
        <Route path="/Tandc" element={<Terms/>}/>
        <Route path="/privacypolicy" element={<PrivacyTerms/>}/>
        <Route path="/refundpolicy" element={<RefundPolicy/>}/>
        <Route path="/cancellationpolicy" element={<CancellationPolicy/>}/>
        <Route path="/shipping-policy" element={<ShippingPolicy/>}/>
        <Route path="/shop-card" element={<NavbarLayout screen={<ShopCard/>} />} />
        
         <Route path="/foundation" element={<NavbarLayout screen={<Foundation />} />} />
        <Route path="/photos" element={<NavbarLayout screen={<Photos />} />} />
       <Route path="/openimage" element={<Openimage/>}/>
       <Route path="/gallery" element={<NavbarLayout screen={<Gallery />} />} />
        <Route path="/shop" element={<NavbarLayout screen={<Shop/>} />} />
        <Route path="/hero" element={<NavbarLayout screen={<Hero/>} />} />

        <Route path="/return-policy" element={<NavbarLayout screen={<ReturnsPolicy/>} />} />
        <Route path="/product/:id" element={<NavbarLayout screen={<ProductDetails/>} />} />
       <Route path="/about" element={<NavbarLayout screen={<About/>} />} />
       <Route path="/contact" element={<NavbarLayout screen={<Contact/>} />} />
      <Route path="//gallery/:id" element={<GallearyDetails/>}/>





        </Routes>




    
    











       
        
        
        





     {/*
     <Header/>
     <Hero/>
     <Tabs/>
     <Pictures/>
     <Footer/>
     <Home/>
     <NewArrivals/>
     <DealOfWeek/>
     <BestSellers/>
     <Contact/>
     <About/>
     <NavbarLayout/> */}
    
    
     
    



    

   
    </>
    
  )
}

export default App
