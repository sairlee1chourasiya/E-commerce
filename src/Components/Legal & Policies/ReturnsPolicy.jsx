import React from 'react'
import { ImCross } from "react-icons/im";
import { FaCircleExclamation } from "react-icons/fa6";
import { PiSealWarningFill } from "react-icons/pi";
import Footer from '../Footer/Footer';
import { NavLink } from 'react-router';

import { MdFlipCameraAndroid } from "react-icons/md";
import "../../style/screen/Legal & Policies/ReturnsPolicy.css";

const ReturnsPolicy = () => {
  return (
    <div className="full-page">
   <div className="upper-part">

    <p><NavLink to="/home">Home</NavLink></p>
    <p>/</p>
    <p>Return Policy</p>
   
   </div>
<div className="return-page">
  <div className="heeading">
    <h2>Returns & Cancellations</h2>
  </div>
  <div className="hori-line"></div>
  <div className="lower-heeading">
    <p>SSI-SUCCESS PVT LTD</p>
  </div>

<div className="first-box">
  <div className="toppart">
  <span ><MdFlipCameraAndroid /></span>
  <h2>General Returns Policy</h2>
  </div>

  <p>Returns is a scheme provided by respective sellers directly under this policy, offering the option of exchange, replacement, and/or refund. All products listed under a particular category may not have the same returns policy. For all products, the specific returns/replacement policy provided on the product page shall prevail over this general policy.

Please keep the product intact, with original accessories, user manuals, and warranty cards in the original packaging at the time of returning the product.</p>
</div>
<div className="scndpart">
  <div className="sscndpart">
    <span><ImCross /></span>
    <h2>Order Cancellations</h2>

  </div>
  <p>We reserve the right to cancel your order, in whole or in part, for reasons including product unavailability, unforeseen <br /> circumstances beyond our control (force majeure), suspected fraudulent activity, violation of our Terms of Use,<br /> or logistical constraints.</p>
<ul>
  <li>In all instances of cancellation by the Seller/Platform, you will not be charged for the canceled order.</li>
    <li>Any payments you have already made will be promptly refunded within 5-7 business days.</li>
    <li>You can track the status of your refund on the Order Details page/section.</li>
        <li>Easy Doorstep Cancellation is available for specific categories prior to final delivery.</li>
      
</ul>
</div>

<div className="catogerypart">


  <h2>Category-Wise Return Windows</h2>
  <p>The return policy is divided into different categories. Please read carefully to understand the conditions under which returns <br />will be accepted.</p>
  <div className="innerbox">
   <div className="leftdiv">
      <button>Refund / Replace</button>
    <h4>10 Days Policy</h4>
    <p>Categories:</p>
    <ul>
      <li>Lifestyle (Clothing, Winter Wear, Footwear, Watches, Accessories, Jewellery)</li>
       <li>Furniture & Home Decor</li>
        <li>Rest of Home Appliances</li>
     <div className="box">
      <p>Condition: For products requiring installation, returns are eligible only when installed by the brand's authorized personnel.</p>
     </div>
    </ul>
   </div>

    <div className="leftdiv">
      <button className="blue">Refund / Replace</button>
    <h4> 7 Days Policy</h4>
    <p>Categories:</p>
    <ul>
      <li>Auto Accessories (Car/Bike kits, media players)</li>
       <li>Toys & Stationary</li>
        <li>Home Utensils & Books</li>
        <li>Sports & Fitness Equipment</li>
     <div className="box">
      <p>Condition: Free replacement provided if delivered in defective/damaged condition or different from the ordered item.s</p>
     </div>
    </ul>
   </div></div>
   <div className="centerdiv">
    <h2>7 Days Service Center Policy</h2>
    <p>Categories:</p>
    <ul>
      <li>Mobiles: Apple, Google, Samsung, MI, Vivo, POCO, Realme, Motorola, Infinix, etc.</li>
 <li>Electronics: Laptops, Tablets, Smart Watches, Headphones, Speakers (Dell, HP, Bose, JBL, etc.)</li>  
 <li>Large Appliances: TVs, ACs, Washing Machines, Refrigerators (LG, Vu, Bosch, Voltas, etc.)</li>
 <div className="box1">
  <p><FaCircleExclamation style={{color:"red"}}/> Important: Brand assistance for device-related issues is subject to brand warranty guidelines. SSI-SUCCESS PVT LTD is a marketplace; the final decision on replacement rests with the seller/brand service center.</p>
 
 </div>
 
 
 
 
  </ul>
   </div>
<div className="lldiv">
   <div className="ldiv">
    <button className='only' >Refund Only</button>
    <h4>Grocery</h4>
    <ul>
      <li> 2 Days: Dairy, Bakery, Fruits, and Vegetables.</li>
          <li>7 Days: Remaining items like pulses, atta, edible oils, etc.</li>
         

    </ul>

   </div>
   <div className="ldiv">
    <button className="only" >Refund Only</button>
    <h4>Grocery</h4>
    <ul>
      <li> 2 Days: Dairy, Bakery, Fruits, and Vegetables.</li>
          <li>7 Days: Remaining items like pulses, atta, edible oils, etc.</li>
         

    </ul>

   </div>




</div></div>

<div className="nondiv">
  <h2>Non-Returnable Items</h2>
  <p>Due to hygiene, personal wellness, and safety reasons, the following categories are strictly non-returnable:</p>
  <ul><li>Innerwear & Lingerie (Boxers, trunks, socks, panties).</li>
  <li>Baby & Mother Care (Diapers, bottle nipples, teether soothers, nipple pullers).</li>
  <li>Women's Intimate Care (Sanitary pads, pantyliners, tampons, female urination devices).</li>
  <li>Oral & Bathroom Hygiene (Toothbrushes, dental floss sticks, toilet brushes, cleaning gloves, condoms).</li>
  <li>Wind Instruments (Harmonicas, Flutes, etc.).</li>
  <h6>* Exception: Returns for damaged or wrong delivery of the above products may be accepted on a case-by-case basis within 5 days of delivery.</h6>
  
  
  
  </ul>
</div>

<div className="lastdiv">

  <h3>  <PiSealWarningFill />Troubleshooting & Resolution</h3>
  <p>In order to help you resolve issues with your product, we may troubleshoot your product either through online tools, over the phone,<br /> and/or through an in-person technical visit. If no defect is confirmed or the issue is not diagnosed within the specified return window,<br /> you will be directed to a brand service center to resolve any subsequent issues. <span>In any case, only one replacement shall be provided.</span></p>
</div>


</div>
<Footer/>


    </div>
  )
}

export default ReturnsPolicy