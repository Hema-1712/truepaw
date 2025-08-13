import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag, FaGooglePlay,FaApple} from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image1 from '../assets/images/v1.webp';
import image2 from '../assets/images/v2.webp';
import image3 from '../assets/images/v3.webp';
import image4 from '../assets/images/v4.webp';
import image5 from '../assets/images/v5.webp';
import image6 from '../assets/images/v6.webp';
import image7 from '../assets/images/v7.webp';
import image8 from '../assets/images/v8.webp';
import image9 from '../assets/images/v9.webp';
import image10 from '../assets/images/v10.webp';
import image11 from '../assets/images/v11.webp';
import image12 from '../assets/images/v12.webp';
import image13 from '../assets/images/v13.webp';
import image14 from '../assets/images/v14.webp';
import image15 from '../assets/images/v15.webp';
import image16 from '../assets/images/v16.webp';
import image17 from '../assets/images/s1.webp';
import image18 from '../assets/images/c1.webp';

function Store() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
    const products = [
    {
      title: "Pet Care Dog Food ",
      price: 899,
      oldPrice: 999,
      discount: "10% OFF",
      image: image1,
      pickType: "Order online for delivery"
    },
    {
      title: "Virbac Dog Supplements Joint Bones",
      price: 1299,
      oldPrice: 1499,
      discount: "13% OFF",
      image:image2,
      pickType: "Order online for pickup"
    },
    {
      title: "Pet Himalaya Scavon Grooming Kit",
      price: 699,
      oldPrice: null,
      discount: null,
      image: image3,
      pickType: "Order online for delivery"
    },
    {
      title: "Himpyrin",
      price: 499,
      oldPrice: 599,
      discount: "17% OFF",
      image: image4,
      pickType: "Order online for pickup"
    },
    
    {
      title: "Himalaya Digestive Plus",
      price: 399,
      oldPrice: 499,
      discount: "10% OFF",
      image: image5,
      pickType: "Order online for pickup"
    },
    {
      title: "Pets Oil",
      price: 499,
      oldPrice: 599,
      discount: "10% OFF",
      image: image6,
      pickType: "Order online for pickup"
    },
    {
      title: "Grooming Pad For Outer",
      price: 599,
      oldPrice: 799,
      discount: "17% OFF",
      image: image7,
      pickType: "Order online for pickup"
    },
    {
      title: "Star Coat Oil ",
      price: 499,
      oldPrice: 599,
      discount: "10% OFF",
      image: image8,
      pickType: "Order online for pickup"
    },,
    {
      title: "Travel Belt For Pets",
      price: 399,
      oldPrice: 599,
      discount: "10% OFF",
      image: image9,
      pickType: "Order online for pickup"
    },
    {
      title: "Leather Neck Belt For Pets",
      price: 499,
      oldPrice: 599,
      discount: "7% OFF",
      image: image10,
      pickType: "Order online for pickup"
    },
    {
      title: "Pets Bowl",
      price: 200,
      oldPrice: 399,
      discount: "8% OFF",
      image: image11,
      pickType: "Order online for pickup"
    },
    {
      title: "Pets Travel Keeper",
      price: 1499,
      oldPrice: 1999,
      discount: "27% OFF",
      image: image12,
      pickType: "Order online for pickup"
    },,
    {
      title: "Pets Groom Pad",
      price: 499,
      oldPrice: 599,
      discount: "17% OFF",
      image: image13,
      pickType: "Order online for pickup"
    },
    {
      title: "Grooming Comb",
      price: 199,
      oldPrice: 499,
      discount: "20% OFF",
      image: image14,
      pickType: "Order online for pickup"
    },
    {
      title: "Chew Toy Pack",
      price: 499,
      oldPrice: 599,
      discount: "17% OFF",
      image: image15,
      pickType: "Order online for pickup"
    },
    {
      title: "Rubber Chewing Toy",
      price: 399,
      oldPrice: 599,
      discount: "17% OFF",
      image: image16,
      pickType: "Order online for pickup"
    }]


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

<div className="container mt-5 mb-5" data-aos="fade-left">
                                                      <img src={image17} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

</div>
    <div className="container py-4" data-aos="fade-left">
      <div className="row g-4" data-aos="fade-left">
        {products.map((product, idx) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" data-aos="fade-left" key={idx}>
            <div className="card h-100 shadow-sm" data-aos="fade-left">
              <img
                src={product.image}
                className="img-fluid"
                alt={product.title}
              />
              <div className="card-body" data-aos="fade-left">
                <h6 className="card-title text-dark">{product.title}</h6>
                <div className="mb-2">
                  {product.oldPrice && (
                    <span className="text-muted text-decoration-line-through me-2">
                      ₹{product.oldPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="fw-bold">₹{product.price.toFixed(2)}</span>
                  {product.discount && (
                    <span className="badge bg-light text-danger border ms-2">
                      {product.discount}
                    </span>
                  )}
                </div>
                <button className="btn btn-primary mb-2 fw-bold">
                  ADD TO CART
                </button>
                <br />
                <small className="text-muted">
                  <span className="text-danger fw-bold">
                    🛒 {product.pickType.split(" ")[0]}
                  </span>{" "}
                  {product.pickType.replace("Order online", "")}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
<div className="container mt-5 mb-5" data-aos="fade-left">
                                                      <img src={image18} alt="bdrop" className='img-fluid' loading='eager' style={{ borderRadius:'10px'}}/>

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
          
          export default Store;
          