import React from "react";

import "../../style/screen/Legal & Policies/PrivacyPolicy.css";
import Footer from "../Footer/Footer";

const PrivacyPolicyData = [
  {
    title: " Collection of Your Information",
    content: `When you use our Platform, we collect and store your information which is provided by you from time to time. Once you give us your personal data, you are not anonymous to us. Where possible, we indicate which fields are required and which fields are optional. You always have the option to not provide data by choosing not to use a particular service,

We may track your buying behavior. preferences, and other information that you choose to provide on our Platform. We use this information to do internal research on our users’ demographics, interests, and behavior to better understand, protect and serve our users. This information is compiled and analyzed on an aggregated basis. This information may include the URL that you just came from, which URL you next go to, your computer browser information, and your IP address.

We may collect personal data (such as email address, delivery address, name, phone number, credit card/debit card and other payment instrument details or medical or health related information) from you when you set up an account or transact with us or participate in any event or contest. While you can browse some sections of our Platform without being a registered member, certain activities do require registration.

If you enroll into our loyalty and membership program, such as SuperCoin, VIP or similar programs offered by SRSWS, we will collect and store your personal data such as name, contact number, email address, communication address, date of birth, gender, zip code, lifestyle information, demographic and work details which is provided by you to SRSWS or a third-party business partner. Additionally, we collect your UPI ID if you choose to pay via our SRSWS UPI platform.

SSI-SUCCESS PVT LTD has onboarded certain third-party business partners on the Platform who specialize in categories like travel ticket reservations, booking online movie tickets, paying online bills and more (Ultra-Partners). SSI-SUCCESS PVT LTD shall not be responsible for the Ultra-Partner's privacy practices or the content of their privacy policies.`
  },

  {
    title: " Use of Demographic / Profile Data / Your Informations",
   content: `We use your personal data to take and fulfill orders, deliver products and services, process payments, and communicate with you about orders, products and services, and promotional offers. To the extent we use your personal data to market to you, we will provide you the ability to opt-out of such uses.

With your consent, we may have access to your SMS, instant messages, contacts in your directory, location, camera, photo gallery and device information. We may also request you to provide your PAN, credit information report, GST Number, Government issued ID cards/number and Know-Your-Customer (KYC) details to check your eligibility for certain products and services.

We will occasionally ask you to participate in optional surveys conducted either by us or through a third-party market research agency. These surveys may ask you for personal data, contact information, date of birth, demographic information, your purchasing behavior or history, and preferences.`
    

  },



  {
     title: "Cookies",
     content:`We use data collection devices such as “cookies” on certain pages of the Platform to help analyze our web page flow, measure promotional effectiveness, and promote trust and safety. “Cookies” are small files placed on your hard drive that assist us in providing our services. Cookies do not contain any of your personal data. We offer certain features that are only available through the use of a “cookie”. You are always free to decline/delete our cookies if your browser permits`,
  }, 

  {
    title: "Sharing of Personal Data",
    content:`SSI-SUCCESS PVT LTD may share such information with their affiliates, business partners, and other third parties for the purpose of conducting the required checks, namely for the purpose of credit underwriting, providing you their products and services, and may market to you as a result of such sharing unless you explicitly opt-out.

For products that are required to be prescribed by qualified professionals under law, we permit processing of such orders on the Platform only upon confirmation that a valid prescription has been uploaded by you. We may, through third-party vendors connect You with medical practitioners, teleconsultants or third-party professionals where required.

We may disclose personal data if required to do so by law or in the good faith belief that such disclosure is reasonably necessary to respond to subpoenas, court orders, or other legal process. We may disclose personal data to law enforcement agencies or third party rights owners.

We and our affiliates will share / sell some or all of your personal data with another business entity should we (or our assets) plan to merge with, or be acquired by that business entity, or reorganization, amalgamation, restructuring of business`,


  },

   {
    title: " Links to Other Sites",
    content:`Our Platform may provide links to other websites or applications that may collect personal data about you and you will be governed by their privacy policies. SSI-SUCCESS PVT LTD shall not be responsible for the privacy practices or the content of their privacy policies.`


  },

  {
    title:"Security Precautions",
    content:`We maintain reasonable physical, electronic and procedural safeguards to protect your information. Whenever you access your account information, we offer the use of a secure server. However, by using the Platform, the users accept the inherent security implications of data transmission over the internet and the World Wide Web which cannot always be guaranteed as completely secure.`,
  },
  


   {
title:"  Choice/Opt-Out",
content:`We provide all users with the opportunity to opt-out of receiving non-essential (promotional, marketing-related) communications after setting up an account with us. If you do not wish to receive promotional communications from us, then please login into the Notification Preference page of Platform www.ssisuccess.com or email ssimr2025@gmail.com to unsubscribe/opt-out.`

  },
   {
    title:" Advertisements on Platform",
    content:`We use third-party advertising companies to serve ads when you visit our Platform. These companies may use information about your visits to this and other websites in order to provide personalized advertisements. You have an option to opt out from tracking of personalized advertising using the “Opt out of Ads Personalization” settings using your device’s settings application.`,
  },

    {
title:"Children Information",
content:`Use of our Platform is available only to persons who can form a legally binding contract under the Indian Contract Act, 1872. We do not knowingly solicit or collect personal data from children under the age of 18 years.`

  },
   {
    title:"  Data Retention",
    content:`We retain your personal data in accordance with applicable laws, for a period no longer than is required for the purpose for which it was collected. However, we may retain data related to you if we believe it may be necessary to prevent fraud or future abuse, to enable SHRI RENUKA SOCIAL WELFARE SAMITI BORIKHURD to exercise its legal rights and/or defend against legal claims, or if required by law.`,
  },
   {
    title:" Limitation of Liability",
    content:"SSI-SUCCESS PVT LTD will not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website, including but not limited to data loss, loss of profits, or service interruption.",
  },
   {
    title:" Your Rights & Consent",
    content:`We take every reasonable step to ensure that your personal data that we process is accurate. You may access, correct, and update your personal data directly through the functionalities provided on the Platform. You have an option to withdraw your consent that you have already provided by writing to us. Please mention “for withdrawal of consent” in the subject line of your communication.

By visiting our Platform or by providing your personal data, you consent to the collection, use, storage, disclosure and otherwise processing of your personal data on the Platform in accordance with this Privacy Policy.`,
  },

   {
    title:"  Changes to this Privacy Policy",
    content:`Please check our Privacy Policy periodically for changes. We may update this Privacy Policy to reflect changes to our information practices. We will alert you to significant changes by posting the date our policy got last updated, placing a notice on our Platform, or by sending you an email when we are required to do so by applicable law.`,
  },



 

]

const PrivacyTerms = () => {
  return (
    <div className="top">
    <div className="page-details">

      <div className="heading">
        <h1>Privacy Policy</h1>
         <div className="red-line"></div>
        <span>Last Updated: September 2025</span>
      </div>


      <div className="top-details">
        <div className="row1">
           <h5>Disclaimer: </h5>
           <span> In case of any discrepancy or difference, the English version will take precedence over the translation.</span>
        </div>

        <div className="row1">
          
           <span> We value the trust you place in us and recognize the importance of secure transactions and information privacy. This Privacy Policy describes how SSI-SUCCESS PVT LTD and its affiliates (collectively "SSI, we, our, us") collect, use, share or otherwise process your personal data through the SSI-SUCCESS PVT. LTD website www.ssisuccess.com , its mobile application, and m-site (hereinafter referred to as the "Platform").   <br/>

<p>While you can browse sections of the Platform without the need of sharing any information with us, however, please note we do not offer any product or service under this Platform outside India and your personal data will primarily be stored and processed in India. By visiting this Platform, providing your information or availing our product/service, you expressly agree to be bound by the terms and conditions of this Privacy Policy, the Terms of Use and the applicable service/product terms and conditions, and agree to be governed by the laws of India including but not limited to the laws applicable to data protection and privacy. If you do not agree please do not use or access our Platform</p>.</span>
        </div>
        
       
        
      </div>
     



      {PrivacyPolicyData.map((item, index) => (
        <div className="term-section" key={index}>

          <h2>
            {index + 1}. {item.title}
          </h2>

          {item.content && (
            <p>{item.content}</p>
          )}

          {item.points && (
            <ul>
              {item.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          )}

          {item.contactDetails && (
            <div className="contact-box">

              {item.contactDetails.map((detail, i) => (
                <p key={i}>

                  <strong>{detail.label}:</strong>{" "}

                  <span>{detail.value}</span>

                </p>
              ))}

            </div>
          )}
          

        </div>
        
      ))}
      <div className="grievance">
      <div className="grievance-card">
        <h1>Grievance Officer</h1>

        <p className="intro">
          In accordance with Information Technology Act 2000 and rules
          made there under, the name and contact details of the
          Grievance Officer are provided below:
        </p>

        <div className="info">
          <p>
            <span>Name:</span> Mr. RAM CHARAN
          </p>

          <p>
            <span>Designation:</span> Chairman
          </p>

          <p>
            <span>Company:</span> SSI-SUCCESS PVT LTD
          </p>

          <p>
            <span>Address:</span> Embassy tech village, M NO 56 WARD NO.
            05 BORIKHURD GRAM AMLA RATEDAKALA DIST. BETUL, Tehsil
            Amla, District Betul.
          </p>

          <p>
            <span>Email:</span>{" "}
            <a href="mailto:ssimr2025@gmail.com">
              ssimr2025@gmail.com
            </a>
          </p>

          <p>
            <span>Customer Support:</span>{" "}
            <a href="tel:+919131928288">+91 9131928288</a>
            {"  //  "}
            <a href="tel:+918120123828">+91 8120123828</a>
          </p>
        </div>

        <hr />

        <div className="bottom-text">
          <p>
            If you have a query, concern, or complaint in relation to
            collection or usage of your personal data under this Privacy
            Policy, please contact us at Email:
            <a href="mailto:ssimr2025@gmail.com">
              {" "}
              ssimr2025@gmail.com
            </a>
            .
          </p>

          <p>
            You can reach our customer support team to address any of
            your queries or complaints related to product and services
            by visiting
            <a
              href="https://www.ssisuccess.com"
              target="_blank"
              rel="noreferrer"
            >
              {" "}
              www.ssisuccess.com
            </a>{" "}
            and choosing ‘Need Help’.
          </p>
        </div>
      </div>
    </div>


      

    </div>
<Footer/>
    </div>
  );
};

export default PrivacyTerms;