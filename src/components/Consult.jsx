import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag, FaGooglePlay,FaApple} from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import cimage1 from '../assets/images/c2.png';
import cimage2 from '../assets/images/c3.webp';
import { Container, Row, Col, Card,  Button } from "react-bootstrap";
import dimage1 from '../assets/images/d1.webp';
import dimage2 from '../assets/images/d2.webp';
import dimage3 from '../assets/images/d3.webp';
import dimage4 from '../assets/images/tes3.jpg';
import dimage5 from '../assets/images/tes2.jpg';
import dimage6 from '../assets/images/cus4.jpg';
import dimage7 from '../assets/images/s1.avif';
import dimage8 from '../assets/images/s2.avif';
import dimage9 from '../assets/images/s3.png';
import dimage10 from '../assets/images/s4.webp';
import dimage11 from '../assets/images/c4.webp';

import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  FaUserMd,
  FaPaw,
  FaClipboardCheck,
  FaPills,
  FaNotesMedical,
  FaUserPlus,
  FaAllergies,
  FaBone,
  FaTooth,
  FaDeaf,
  FaEye,
  FaVenusMars,
  FaAppleAlt
} from "react-icons/fa";
function Consult() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  
const features = [
    { icon: <FaUserMd />, text: "Verified Doctors" },
    { icon: <FaClipboardCheck />, text: "Free follow-up" },
    { icon: <FaPills />, text: "Medicine delivery" }
  ];

  const categories = [
    { icon: <FaNotesMedical />, text: "General Checkup" },
    { icon: <FaUserPlus />, text: "New Pet Parent" },
    { icon: <FaAllergies />, text: "Skin Issues" },
    { icon: <FaBone />, text: "Digestive Issues" },
    { icon: <FaPaw />, text: "Paws & Limbs" },
    { icon: <FaTooth />, text: "Dental Issues" },
    { icon: <FaDeaf />, text: "Ears Issues" },
    { icon: <FaEye />, text: "Eyes Issues" },
    { icon: <FaVenusMars />, text: "Reproduction" },
    { icon: <FaAppleAlt />, text: "Nutrition" }
  ];
const vets = [
  {
    name: "Dr. Ashitha Suresh",
    specialization: "Gynaecology & Obstetrics | 8+ Years",
    qualification: "Veterinarian, MVSc PhD",
    img: dimage1,
  },
  {
    name: "Dr. Rashmi S",
    specialization: "Gynaecology & Obstetrics | 6+ Years",
    qualification: "MVSc PhD",
    img: dimage2,
  },
  {
    name: "Dr. Anu GS",
    specialization: "General Medicine | 3+ Years",
    qualification: "Associate Veterinarian, MVSc",
    img: dimage3,
  },
  {
    name: "Dr. Kiran Raj",
    specialization: "Surgery | 10+ Years",
    qualification: "Veterinarian, MVSc",
    img: dimage4,
  },
  {
    name: "Dr. Neha Menon",
    specialization: "Dermatology | 5+ Years",
    qualification: "MVSc",
    img: dimage5,
  },
  {
    name: "Dr. Sanjay Kumar",
    specialization: "Orthopaedics | 12+ Years",
    qualification: "Veterinarian, MVSc PhD",
    img: dimage6,
  }
];
const highlights = [
  {
    icon: dimage7,
    title: "24hr Delivery",
    subtitle: "In 24 cities"
  },
  {
    icon: dimage8,
    title: "1,50,000+",
    subtitle: "Happy pet parents"
  },
  {
    icon: dimage9,
    title: "Complimentary vet consult",
    subtitle: "For every new member"
  },
  {
    icon: dimage10,
    title: "Pet Pharmacy",
    subtitle: "Exclusive"
  }
];


  return (
        <>
          {/* Navbar */}
          <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'black' }} data-aos="slide-right">
            <div className="container-fluid">
              <Link className="navbar-brand text-white" to="/">TRUEPAW</Link>
              <Link to="/">
                                      <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                      </Link>
              <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                <span className="navbar-toggler-icon"></span>
              </button>
    
              <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                <ul className="navbar-nav">
                  <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                  <li className="nav-item mx-2"><Link to="/store" className="nav-link text-white">PET WARHOUSE</Link></li>
                  <li className="nav-item mx-2"><Link to="/consult" className="nav-link text-white">CONSULT A VET</Link></li>
                  <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                 <li className="nav-item mx-2"><Link to="/pharm" className="nav-link text-white">PHARMACY</Link></li>
  
                  <li className="nav-item mx-2"><Link to="/sign" className="nav-link text-white">REGISTER / LOGIN</Link></li>
    
                </ul>
                  <div className="d-flex gap-3 align-items-center justify-content-center">
            <FaSearch style={{ cursor: 'pointer' }} />
            <FaShoppingBag style={{ cursor: 'pointer' }} />
          </div>
              </div>
            
            </div>
             
        </nav>

<div className="container mt-5 mb-5" data-aos="slide-right">
                                      <img src={cimage1} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

</div>
  
    <section className="py-5 bg-white" data-aos="slide-right">
      <Container>
        {/* Top Features */}
        <Row className="text-center mb-4" data-aos="slide-right">
          {features.map((f, i) => (
            <Col key={i} md={4} className="mb-3" data-aos="slide-right">
              <div className="d-flex flex-column align-items-center" data-aos="slide-right">
                <div className="text-primary mb-2" data-aos="slide-right" style={{ fontSize: "3.5rem" }}>
                  {f.icon}
                </div>
                <h6 className="fw-semibold" data-aos="slide-right">{f.text}</h6>
              </div>
            </Col>
          ))}
        </Row>

        {/* Title */}
        <h4 className="text-center fw-bold mb-4" data-aos="slide-right">
          Get trusted advice on your pet’s health
        </h4>

        {/* Categories */}
        <Row className="text-center g-4 justify-content-center" data-aos="slide-right">
          {categories.map((c, i) => (
            <Col key={i} xs={6} sm={4} md={3} lg={2}>
              <div
                className="d-flex flex-column align-items-center" data-aos="slide-right"
                style={{ minHeight: "120px" }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mb-2" data-aos="slide-right"
                  style={{
                    backgroundColor: "#cceeff",
                    width: "70px",
                    height: "70px",
                    fontSize: "1.5rem",
                    color: "#000"
                  }}
                >
                  {c.icon}
                </div>
                <small>{c.text}</small>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
<div className="container mt-5 mb-5" data-aos="slide-right">
  <h4>
    37% of dogs and 58% of cats get anxious during vet visits
  </h4>
                                      <img src={cimage2} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>
<h3>
  Get Stress-Free Pet Care from the comfort of your home
</h3>
<Link to="/" className='btn btn-warning'>
CONSULT NOW</Link>
</div>



    <Container className="py-5">
      <h3 className="text-center fw-bold mb-4">
        Access our expert vets from anywhere
      </h3>
      <Row className="justify-content-center">
        {vets.map((vet, index) => (
          <Col md={4} sm={6} xs={12} key={index} className="mb-4">
            <Card className="shadow-sm border-0 text-center p-4 h-100">
              <div
                style={{
                  width: "140px",
                  height: "140px",
                  margin: "0 auto",
                  backgroundColor: "#b3e6ff",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <img
                  src={vet.img}
                  alt={vet.name}
                  roundedCircle
                  style={{ width: "120px", height: "120px", objectFit: "cover" }}
                />
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mt-3">{vet.name}</Card.Title>
                <Card.Text className="text-muted mb-1">
                  {vet.specialization}
                </Card.Text>
                <small className="text-secondary">{vet.qualification}</small>
                <div className="mt-3">
                  <Button variant="primary" size="sm">
                    Consult Now
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>

<div className="container mt-5 mb-5">
                                                      <img src={dimage11} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

</div>
    <div style={{ backgroundColor: "#eaf5c8", padding: "20px 0" }}>
      <Container>
        <Row className="text-center">
          {highlights.map((item, index) => (
            <Col md={3} sm={6} xs={12} key={index} className="mb-3">

              <div
                style={{
                  backgroundColor: "white",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 10px"
                }}
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  style={{ width: "30px", height: "30px" }}
                />
              </div>
              <h6 className="fw-bold text-success">{item.title}</h6>
              <p className="mb-0 text-success" style={{ fontSize: "14px" }}>
                {item.subtitle}
              </p>
            </Col>
          ))}
        </Row>
      </Container>
    </div>



                <footer>
                  <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
                    <div className="footer-links">
                      <h3>TRUE PAW</h3>
                      <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/store">Store</Link></li>
                        <li><Link to="/about">About us</Link></li>
                        <li><Link to="/consult">Find A Store</Link></li>
                        <li><a href="#">Store Locator</a></li>
                      </ul>
                    </div>
                       
          
                    <div className="footer-links">
                      <h3>SUPPORT</h3>
                      <ul>
                        <li><a href="#">Refund Policy</a></li>
                        <li><a href="#">Shipping Policy</a></li>
                        <li><a href="#">Track By Order</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                                      <li><a href="#">Terms & Conditions</a></li>
          
                      </ul>
                    </div>
          
                    <div className="footer-links">
                      <h3>DEVELOPERS</h3>
                      <ul>
                        <li><a href="#">Support</a></li>
                        <li><a href="#">Press</a></li>
                        <li><a href="#">Legal</a></li>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Careers</a></li>
                      </ul>
                    </div>
          
                    <div className="footer-links">
                                                <h3>CUSTOMER SUPPORT</h3>
                                                <p>Email: support@truepaw.com</p>
                                <p>Call: 1800-123-4567</p>
                                <p>Mon - Sun: 7AM to 11PM</p>
                                            </div>
                                           
                                           <div className="footer-links">
                      <h6>Download App</h6>
                                <div className="d-flex gap-2 mb-3">
                                  <button className="btn btn-outline-light btn-sm">
                                    <FaGooglePlay className="me-1" /> Google Play
                                  </button>
                                  <button className="btn btn-outline-light btn-sm">
                                    <FaApple className="me-1" /> App Store
                                  </button>
                                </div>
                                </div>
                  </div>
                 <div className="footer-bottom"data-aos="slide-right">
                               <div className="icons"data-aos="slide-right">
                                <i className="bi bi-facebook"></i>
                                <i className="bi bi-linkedin"></i>
                                <i className="bi bi-pinterest"></i>
                                <i className="bi bi-whatsapp"></i>
                                <i className="bi bi-instagram"></i>
                              </div>
                                 <p>TRUEPAW &copy; 2025 All rights reserved.</p>
                                 </div>
                </footer>
              </>
            );
          }
          
          export default Consult;
          