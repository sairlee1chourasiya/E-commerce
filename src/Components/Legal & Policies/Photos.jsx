import React from 'react'
import  img1 from "../../assets/img1.jpeg";
import  img2 from "../../assets/img2.jpeg";
import  img3 from "../../assets/img3.jpeg";
import  img4 from "../../assets/img4.jpeg";
import  img5 from "../../assets/img5.jpeg";
import  img6 from "../../assets/img6.jpeg";
import  img7 from "../../assets/img7.jpeg";
import  img8 from "../../assets/img8.jpeg";
import  img9 from "../../assets/img9.jpeg";
import  img10 from "../../assets/img10.jpeg";
import  img11 from "../../assets/img11.jpeg";
import  img12 from "../../assets/img12.jpeg";
import  img13 from "../../assets/img13.jpeg";
import "../../style/screen/Legal & Policies/Photos.css"






import Footer from '../Footer/Footer'

const Photogrid = [
{
    imagee:img1,
   button:"Award", 
},

 {
    imagee:img2,
   button:"Award", 
},
 {
    imagee:img3,
   button:"Award", 
},
 {
    imagee:img4,
   button:"Award", 
},
 {
    imagee:img5,
   button:"Award", 
},
 {
    imagee:img6,
   button:"Award", 
},
 {
    imagee:img7,
   button:"Award", 
},
 {
    imagee:img8,
   button:"Award", 
},
 {
    imagee:img9,
   button:"Award", 
},
 {
    imagee:img10,
   button:"Award", 
},
 {
    imagee:img11,
   button:"Award", 
},
 {
    imagee:img12,
   button:"Award", 
},
 {
    imagee:img13,
   button:"Award", 
},]
 

const Photos = () => {
  return (
    <>
   <div className="photo-grid">

    {Photogrid.map((item,index)=>(
        <div className="photos" key={index}>
            <img src={item.imagee}  />
            <button className='award'>{item.button}</button>
        </div>
    )
    )}
    
    
    
    
       </div>
       <Footer/>
       </>
  )
}

export default Photos