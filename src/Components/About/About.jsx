import React, { useEffect, useState } from "react";

import "../../style/screen/About/About.css";

import Goal from "../Goal/Goal";
import Facilities from "../Facilities/Facilities";
import Footer from "../Footer/Footer";



const TEAM_IMAGE_1 =
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80";

const TEAM_IMAGE_2 =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80";

const TEAM_IMAGE_3 =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80";



const MEMBER_IMAGES = [

  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",

  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",

  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",

  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80",

];




async function callClaude(prompt) {

  const response = await fetch(
    "https://ssi.apis.netroot.in/api/categories/active",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({

        model: "claude-sonnet-4-20250514",

        max_tokens: 1000,

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

      }),

    }
  );

  const data = await response.json();

  return data.content?.[0]?.text || "";
}




const About = () => {

 

  // HERO ANIMATION
  const [visible, setVisible] = useState(false);

  // ABOUT DATA
  const [aboutData, setAboutData] = useState(null);

  // TEAM DATA
  const [teamData, setTeamData] = useState([]);

  // LOADING
  const [loading, setLoading] = useState(true);




  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);




  useEffect(() => {

    async function fetchAboutData() {

      try {

        const result = await callClaude(`

Generate About Us content for SSI-Success Pvt Ltd.

Return JSON only.

{
  "tagline": "short tagline",
  "description": "company description",
  "experience": "10+",
  "clients": "500+",
  "members": "50+",
  "heading": "Innovation, Quality, and Trust.",
  "para1": "paragraph 1",
  "para2": "paragraph 2"
}

`);

        
        const cleanData = result
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        const finalData = JSON.parse(cleanData);

        setAboutData(finalData);

      }

      catch (error) {

        console.log(error);

        // FALLBACK DATA

        setAboutData({

          tagline: "WELCOME TO",

          description:
            "SSI-Success Pvt Ltd is a trusted company providing quality products and excellent customer services.",

          experience: "10+",

          clients: "500+",

          members: "50+",

          heading: "Innovation, Quality, and Trust.",

          para1:
            "Our goal is to provide modern and affordable solutions for every customer.",

          para2:
            "Our skilled team works hard to ensure customer satisfaction and company growth.",

        });

      }

      finally {

        setLoading(false);

      }

    }

    fetchAboutData();

  }, []);





  useEffect(() => {

    async function fetchTeamData() {

      try {

        const result = await callClaude(`

Generate 4 professional team members for SSI-Success Pvt Ltd.

Return JSON only.

[
  {
    "name": "Full Name",
    "role": "Job Role",
    "bio": "short bio"
  }
]

`);

        
        const cleanData = result
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        const finalData = JSON.parse(cleanData);

        setTeamData(finalData);

      }

      catch (error) {

        console.log(error);

        // FALLBACK TEAM

        setTeamData([

          {
            name: "Rajesh Sharma",
            role: "CEO & Founder",
            bio: "Experienced leader driving innovation and business growth.",
          },

          {
            name: "Priya Mehta",
            role: "Chief Technology Officer",
            bio: "Technology expert building modern and scalable solutions.",
          },

          {
            name: "Amit Verma",
            role: "Head of Operations",
            bio: "Ensures smooth operations and customer satisfaction.",
          },

          {
            name: "Sneha Patel",
            role: "Lead Designer",
            bio: "Creative designer focused on user-friendly experiences.",
          },

        ]);

      }

    }

    fetchTeamData();

  }, []);




  return (

    <div className="about-page">

      {}

      <div className="breadcrumb">

        <span className="breadcrumb-home">
          Home
        </span>

        <span className="breadcrumb-sep">
          /
        </span>

        <span className="breadcrumb-active">
          About Us
        </span>

      </div>






      <section className="hero-section">

        {/* LEFT TEXT */}

        <div className={`hero-text ${visible ? "visible" : ""}`}>

          <p className="hero-label">

            {loading
              ? "WELCOME TO"
              : aboutData?.tagline}

          </p>

          <h1 className="hero-title">

            SSI-SUCCESS
            <br />
            PVT LTD.

          </h1>

          <p className="hero-desc">

            {loading
              ? "Loading..."
              : aboutData?.description}

          </p>

          <button className="hero-btn">

            DISCOVER OUR STORY

          </button>



    

          <div className="hero-stats">

            <div className="stat-item">

              <span className="stat-value">
                {aboutData?.experience}
              </span>

              <span className="stat-label">
                Years Experience
              </span>

            </div>

            <div className="stat-item">

              <span className="stat-value">
                {aboutData?.clients}
              </span>

              <span className="stat-label">
                Happy Clients
              </span>

            </div>

            <div className="stat-item">

              <span className="stat-value">
                {aboutData?.members}
              </span>

              <span className="stat-label">
                Team Members
              </span>

            </div>

          </div>

        </div>



     

        <div className={`hero-images ${visible ? "visible" : ""}`}>

          <div className="hero-img-back">

            <img
              src={TEAM_IMAGE_2}
              alt="office"
            />

          </div>

          <div className="hero-img-front">

            <img
              src={TEAM_IMAGE_1}
              alt="team"
            />

          </div>

        </div>

      </section>





      

      <section className="iqt-section">

        <div className="iqt-inner">

          {/* IMAGE */}

          <div className="iqt-img-wrapper">

            <div className="iqt-img-frame">

              <img
                src={TEAM_IMAGE_3}
                alt="team work"
              />

            </div>

            <div className="iqt-accent-box"></div>

          </div>



          

          <div className="iqt-text">

            <h2 className="iqt-heading">

              {aboutData?.heading}

            </h2>

            <div className="iqt-divider"></div>

            <p className="iqt-para">

              {aboutData?.para1}

            </p>

            <p className="iqt-para">

              {aboutData?.para2}

            </p>

          </div>

        </div>

      </section>






      <Goal />

      <Facilities />






      <section className="team-section">

       

        <div className="team-header">

          <p className="team-label">
            OUR PEOPLE
          </p>

          <h2 className="team-title">

            Meet Our
            <span className="highlight">
              {" "}Leadership
            </span>

          </h2>

          <div className="iqt-divider"></div>

          <p className="team-subtitle">

            Meet the passionate people behind
            our company's success and growth.

          </p>

        </div>



       

        <div className="team-grid">

          {teamData.map((member, index) => (

            <div className="team-card" key={index}>

              {/* IMAGE */}

              <div className="team-avatar">

                <img
                  src={MEMBER_IMAGES[index]}
                  alt={member.name}
                />

              </div>

            

              <h3 className="team-name">

                {member.name}

              </h3>

           

              <p className="team-role">

                {member.role}

              </p>

           

              <p className="team-bio">

                {member.bio}

              </p>

            </div>

          ))}

        </div>

      </section>

      <Footer />

    </div>
  );
};

export default About;