import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag, FaGooglePlay,FaApple} from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image1 from '../assets/images/m1.webp';
import image2 from '../assets/images/m2.webp';
import image3 from '../assets/images/m3.webp';
import image4 from '../assets/images/m4.webp';
import image5 from '../assets/images/m5.webp';
import image6 from '../assets/images/m6.webp';
import image7 from '../assets/images/h2.webp';
import image8 from '../assets/images/h3.webp';
import image9 from '../assets/images/h4.webp';
import image10 from '../assets/images/h5.webp';


import { Container, Row, Col, Card,Button,Form } from "react-bootstrap";
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  
const services = [
  { title: "Consult a Vet", image: image8, text: "Get advice for  pet’s health." },
  { title: "Pet Pharmacy", image: image9, text: "Trusted medicines delivered fast." },
  { title: "Grooming", image: image7, text: "Pamper your pet our services." },
  { title: "Adoption", image: image10, text: "Find your new furry friend today." }
];
const reviews = [
  {
    name: "Aarav Sharma",
    location: "Mumbai",
    text: "TruePaw has been a blessing! My dog received the best care and the vet was extremely kind."
  },
  {
    name: "Priya Mehta",
    location: "Delhi",
    text: "The pharmacy service is excellent — I got my pet’s medicine delivered within 24 hours!"
  },
  {
    name: "Rohan Kumar",
    location: "Bangalore",
    text: "Booking a vet consultation was super easy and the advice was very helpful."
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
 <div id="manualCarousel" className="carousel slide mt-4 mb-5" data-bs-ride="carousel" data-aos="slide-up" >
                        <div className="carousel-inner">
                          <div className="carousel-item active">
                            <img src={image1} className="img-fluid" alt="Slide 1" />
                          </div>
                          <div className="carousel-item">
                            <img src={image2} className="img-fluid" alt="Slide 2" />
                          </div>
                          <div className="carousel-item">
                            <img src={image3} className="img-fluid" alt="Slide 3" />
                          </div>
                          <div className="carousel-item">
                            <img src={image4} className="img-fluid" alt="Slide 4" />
                          </div>
                           <div className="carousel-item">
                            <img src={image5} className="img-fluid" alt="Slide 5" />
                          </div>
                           <div className="carousel-item">
                            <img src={image6} className="img-fluid" alt="Slide 6" />
                          </div>
                        </div>
                
                        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
                          <span className="carousel-control-prev-icon"></span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
                          <span className="carousel-control-next-icon"></span>
                        </button>
                
                        <div className="carousel-indicators">
                          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
                          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
                          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
                                      <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
                                      <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
                                                    <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="5"></button>

                        </div>
                      </div>
                       <Container className="my-5" data-aos="slide-right">
        <h2 className="text-center mb-4"  data-aos="slide-right">Our Services</h2>
        <Row>
          {services.map((service, idx) => (
            <Col md={3} sm={6} key={idx} className="mb-4"  data-aos="slide-right">
              <Card className="text-center shadow-sm"  data-aos="slide-right">
                <Card.Img
                  variant="top"
                  src={service.image}
                  style={{ height: "150px", width: "300px" , objectFit: "contain" }}
                />
                <Card.Body>
                  <Card.Title>{service.title}</Card.Title>
                  <Card.Text>{service.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
 <Container id="consult" className="my-5"  data-aos="slide-right">
        <h2 className="text-center text-white mb-4"  data-aos="slide-right">Book a Vet Consultation</h2>
        <Row className="justify-content-center bg-light"  data-aos="slide-right">
          <Col md={6}>
            <Card className="p-4 shadow-sm bg-info"  data-aos="slide-right">
              <Form>
                <Form.Group className="mb-3"  data-aos="slide-right">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" required />
                </Form.Group>

                <Form.Group className="mb-3"  data-aos="slide-right">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" required />
                </Form.Group>

                <Form.Group className="mb-3"  data-aos="slide-right">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control type="tel" placeholder="Enter your phone number" required />
                </Form.Group>

                <Form.Group className="mb-3"  data-aos="slide-right">
                  <Form.Label>Pet Type</Form.Label>
                  <Form.Select required>
                    <option>Dog</option>
                    <option>Cat</option>
                   
                    <option>Other</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3"  data-aos="slide-right">
                  <Form.Label>Preferred Date</Form.Label>
                  <Form.Control type="date" required />
                </Form.Group>

                <Form.Group className="mb-3"  data-aos="slide-right">
                  <Form.Label>Additional Notes</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Describe your pet's issue" />
                </Form.Group>

                <Button variant="success" type="submit" className="w-100">
                  Book Consultation
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Contact Details */}
      <Container id="contact" className="my-5"  data-aos="slide-left">
        <h2 className="text-center mb-4"  data-aos="slide-left">Contact Us</h2>
        <Row className="text-center"  data-aos="slide-left">
          <Col md={4}>
            <h5>📍 Address</h5>
            <p>123 Pet Street, Paw City, India</p>
          </Col>
          <Col md={4}>
            <h5>📞 Phone</h5>
            <p>+91 98765 43210</p>
          </Col>
          <Col md={4}>
            <h5>📧 Email</h5>
            <p>support@truepaw.com</p>
          </Col>
        </Row>
      </Container>
<section className="blog-preview"  data-aos="flip-left">
  <div className="container" data-aos="flip-left">
    <h2>Latest Pet Care Tips</h2>
    <div className="blog-grid" data-aos="flip-left">
      <div className="blog-card" data-aos="flip-left">
        <h4>5 Ways to Keep Your Pet Active Indoors</h4>
        <p>Fun activities to keep your pet healthy at home...</p>
      </div>
      <div className="blog-card" data-aos="flip-left">
        <h4>Understanding Common Skin Issues in Dogs</h4>
        <p>Learn to spot early signs of skin problems...</p>
      </div>
      <div className="blog-card" data-aos="flip-left" >
        <h4>Vaccination Schedule for Puppies</h4>
        <p>Essential vaccines every pet owner should know...</p>
      </div>
    </div>
  </div>
</section>
<section className="cta mb-5" data-aos="flip-left">
  <div className="container" data-aos="flip-left">
    <h2>Your Pet Deserves the Best</h2>
    <p>Book a vet consultation or order medicines now — it’s quick and easy!</p>
    <button className="btn-cta">Get Started</button>
  </div>
</section>

      {/* Highlight Bar */}
      <div className="py-4" style={{ background: "#e9f5cc" }}  data-aos="slide-left">
        <Container>
          <Row className="text-center"  data-aos="slide-left">
            <Col md={3}>
              <img src="/images/delivery.png" alt="" width="40" />
              <h6 className="fw-bold mt-2">24hr Delivery</h6>
              <p>In 24 cities</p>
            </Col>
            <Col md={3}>
              <img src="/images/happy.png" alt="" width="40" />
              <h6 className="fw-bold mt-2">1,50,000+ Happy Pet Parents</h6>
              <p>Pet Lovers</p>
            </Col>
            <Col md={3}>
              <img src="/images/consult.png" alt="" width="40" />
              <h6 className="fw-bold mt-2">Complimentary Vet Consult</h6>
              <p>For every new member</p>
            </Col>
            <Col md={3}>
              <img src="/images/pharmacy-icon.png" alt="" width="40" />
              <h6 className="fw-bold mt-2">Pet Pharmacy</h6>
              <p>Exclusive</p>
            </Col>
          </Row>
        </Container>
      </div>



    <section className="reviews">
      <div className="container">
        <h2>What Our Pet Parents Say</h2>
        <div className="review-grid">
          {reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <p className="review-text">"{review.text}"</p>
              <h4>{review.name}</h4>
              <span>{review.location}</span>
            </div>
          ))}
        </div>
      </div>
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
          
          export default Home;
          