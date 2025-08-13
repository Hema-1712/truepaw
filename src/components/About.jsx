import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag, FaGooglePlay,FaApple} from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import aimage1 from '../assets/images/a1.jpg';
import aimage2 from '../assets/images/a.jpg';
import { FaPaw, FaHeart, FaLeaf, FaShieldAlt, FaSmile, FaHandshake } from "react-icons/fa";
import { Container, Row, Col, Card, ListGroup, Badge, Button } from "react-bootstrap";

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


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
<div className="container mt-5 mb-5" data-aos="zoom-out">
                                      <img src={aimage1} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

</div>
<div className="container mt-5 mb-5"data-aos="zoom-out">
    <div className="row" data-aos="zoom-out" style={{gap:'100px'}}>
        <div className="col-md-5" data-aos="zoom-out">
            <h4>
                ABOUT US
            </h4>
            <h6>
                At TruePaw, we believe every tail wag, every happy purr, and every playful hop deserves the very best. Founded with a deep love for animals, our mission is simple – to provide high-quality, safe, and affordable pet products that keep your furry (and sometimes feathery or scaly!) family members happy and healthy.
<br/>
We understand that pets aren’t “just animals” – they’re family. That’s why we carefully source products that are vet-approved, ethically made, and tested for comfort, durability, and safety. From nutritious food and fun toys to grooming essentials and cozy accessories, we bring you everything your pet needs under one roof.
<br/>

At TruePaw, we’re more than just a pet store – we’re a community of pet lovers. Our team is made up of passionate pet parents who know the joy (and occasional chaos) of caring for an animal companion. Whether it’s offering expert advice, helping you choose the right food, or simply sharing cute pet stories, we’re here to make your pet journey easier and more joyful.
<br/>

Because when it comes to your pet, only the truest care will do.
            </h6>
        </div>
        <div className="col-md-5" data-aos="zoom-out">
                                      <img src={aimage2} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

        </div>
    </div>
</div>


    <section className="py-5 bg-light"data-aos="flip-right">
      <Container>
        {/* Header */}
        <div className="text-center mb-5" data-aos="flip-right">
          <h6 className="text-uppercase text-danger fw-bold" data-aos="flip-right">TruePaw</h6>
          <h2 className="fw-bold" data-aos="flip-right">Our Vision, Mission & Promise</h2>
          <p className="text-dark mx-auto" data-aos="flip-right" style={{ maxWidth: "720px" }}>
            We exist to keep tails wagging and hearts purring — with safe products,
            honest pricing, and real human care.
          </p>
        </div>

        {/* Cards Row */}
        <Row className="g-4" data-aos="flip-right">
          {/* Vision */}
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0" data-aos="flip-right">
              <Card.Body>
                <div className="text-primary mb-3" data-aos="flip-right" style={{ fontSize: "2rem" }}>
                  <FaPaw />
                </div>
                <Card.Title className="fw-bold" data-aos="flip-right">Our Vision</Card.Title>
                <Card.Subtitle className="mb-3 text-dark" data-aos="flip-right">
                  A happier world for every pet and pet parent.
                </Card.Subtitle>
                <ListGroup variant="flush" data-aos="flip-right">
                  <ListGroup.Item>Make premium, pet-safe essentials accessible to all.</ListGroup.Item>
                  <ListGroup.Item>Champion ethical sourcing and eco-aware packaging.</ListGroup.Item>
                  <ListGroup.Item>Build a trusted community of caring pet lovers.</ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>

          {/* Mission */}
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0" data-aos="flip-right">
              <Card.Body>
                <div className="text-danger mb-3" data-aos="flip-right" style={{ fontSize: "2rem" }}>
                  <FaHeart />
                </div>
                <Card.Title className="fw-bold" data-aos="flip-right">Our Mission</Card.Title>
                <Card.Subtitle className="mb-3 text-dark" data-aos="flip-right">
                  Deliver quality, comfort, and care in every product we offer.
                </Card.Subtitle>
                <ListGroup variant="flush" data-aos="flip-right">
                  <ListGroup.Item>Curate vet-approved, durable products pets love.</ListGroup.Item>
                  <ListGroup.Item>Offer honest pricing with transparent quality.</ListGroup.Item>
                  <ListGroup.Item>Support pet parents with friendly, expert guidance.</ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>

          {/* Promise */}
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0" data-aos="flip-right">
              <Card.Body>
                <div className="text-success mb-3" data-aos="flip-right" style={{ fontSize: "2rem" }}>
                  <FaShieldAlt />
                </div>
                <Card.Title className="fw-bold" data-aos="flip-right">Our Promise</Card.Title>
                <Card.Subtitle className="mb-3 text-dark" data-aos="flip-right">
                  True care, true quality — always.
                </Card.Subtitle>
                <div className="d-flex flex-wrap gap-2" data-aos="flip-right">
                  <Badge bg="primary" data-aos="flip-right"><FaShieldAlt className="me-1" /> Pet-Safe & Tested</Badge>
                  <Badge bg="success" data-aos="flip-right"><FaLeaf className="me-1" /> Ethically Sourced</Badge>
                  <Badge bg="warning text-dark" data-aos="flip-right"><FaSmile className="me-1" /> Delight Guaranteed</Badge>
                  <Badge bg="info" data-aos="flip-right"><FaHandshake className="me-1" /> Human Support</Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* CTA */}
        <div className="mt-5 p-4 bg-primary text-white rounded text-center" data-aos="slide-right">
          <p className="mb-3"  data-aos="slide-right">
            With every order, we donate a portion to local animal welfare initiatives.
          </p>
          <Button variant="light" href="/about" className="fw-bold">
            Learn More
          </Button>
        </div>
      </Container>
    </section>
 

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
          
          export default About;
          