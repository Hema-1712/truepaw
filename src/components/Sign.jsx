
import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag, FaGooglePlay,FaApple} from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Sign() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    userType: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Add form submission logic (API call) here
    alert('Account created successfully!');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      userType: '',
      password: ''
    });
  };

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
  
    
    <div className="container text-light mt-5 mb-5 " data-aos="fade-up">
      <div className="signup-form bg-success p-4 shadow rounded mx-auto" style={{ maxWidth: '500px' }}data-aos="slide-right">
        <h2 className="text-center text-light mb-4">Sign Up TRUEPAW</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" data-aos="flip-right">Full Name</label>
            <input
              type="text"
              className="form-control"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label"data-aos="flip-right">Email Address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3"data-aos="flip-right">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          

          <div className="mb-3"data-aos="flip-right">
            <label className="form-label">Create Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-danger w-100"data-aos="flip-right">Create Account</button>
        </form>
        <p className="text-center mt-3"data-aos="flip-right">
          Already have an account? <Link to="/log" >
          LOG IN</Link>
        </p>
      </div>
    </div>
 

   
 
  
    {/* Footer */}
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
  
  export default Sign;
  