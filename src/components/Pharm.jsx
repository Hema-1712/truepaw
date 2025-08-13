import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag, FaGooglePlay,FaApple} from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import cimage1 from '../assets/images/dd1.webp';
import cimage2 from '../assets/images/dd2.webp';
import cimage3 from '../assets/images/dd3.webp';
import cimage4 from '../assets/images/dd4.webp';
import cimage5 from '../assets/images/f1.jpg';
import cimage6 from '../assets/images/f2.jpg';
import cimage7 from '../assets/images/f3.jpg';
import cimage8 from '../assets/images/f4.jpg';
import cimage9 from '../assets/images/p1.webp';

function Pharm() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  
const categories = [
  { name: "Flea & Tick", image: cimage4 },
  { name: "Dewormers", image: cimage1 },
  { name: "Supplements", image: cimage2 },
  { name: "Skin Care", image: cimage3 }
];

const products = [
  { name: "Flea Treatment Spray", price: "₹499", image: cimage5 },
  { name: "Multivitamin Chews", price: "₹699", image: cimage6 },
  { name: "Antifungal Shampoo", price: "₹299", image: cimage7 },
  { name: "Deworming Tablet", price: "₹199", image: cimage8 }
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



      {/* Banner */}
      <div className="text-center bg-success text-white py-5" data-aos="slide-left">
        <h1>TruePaw Pharmacy</h1>
        <p>Trusted medicines & supplements for your pets, delivered to your door.</p>
      </div>

      {/* Search Bar */}
      <Container className="my-4" data-aos="slide-left">
        <Form className="d-flex" data-aos="slide-left">
          <Form.Control type="search" placeholder="Search medicines..." className="me-2" />
          <Button variant="success" data-aos="slide-left">Search</Button>
        </Form>
      </Container>

      {/* Categories */}
      <Container className="my-5" data-aos="slide-left">
        <h3 className="mb-4" data-aos="slide-left">Shop by Category</h3>
        <Row>
          {categories.map((cat, idx) => (
            <Col md={3} sm={6} xs={12} key={idx} className="mb-4" data-aos="slide-left">
              <Card className="text-center shadow-sm" data-aos="slide-left">
                <Card.Img variant="top" src={cat.image} style={{ height: "150px", objectFit: "contain" }} />
                <Card.Body>
                  <Card.Title>{cat.name}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
<div className="container mt-5" data-aos="slide-left">
                                                      <img src={cimage9} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>


</div>
      {/* Featured Products */}
      <Container className="my-5" data-aos="slide-left">
        <h3 className="mb-4" data-aos="slide-left">Featured Products</h3>
        <Row>
          {products.map((prod, idx) => (
            <Col md={3} sm={6} xs={12} key={idx} className="mb-4">
              <Card className="text-center shadow-sm" data-aos="slide-left">
                <Card.Img variant="top" src={prod.image} style={{ height: "150px", objectFit: "contain" }} />
                <Card.Body>
                  <Card.Title>{prod.name}</Card.Title>
                  <Card.Text className="fw-bold text-success" data-aos="slide-left">{prod.price}</Card.Text>
                  <Button variant="success" data-aos="slide-left">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
   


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
          
          export default Pharm;
          