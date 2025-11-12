import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    console.log('Newsletter signup:', email);
    alert('Thank you for subscribing! (This is a demo)');
    setEmail('');
  };

  return (
    <footer style={{ backgroundColor: '#343a40', color: 'white', padding: '40px 0 20px' }}>
      <div className="container">
      
        <div className="row">
       
          <div className="col-md-3 col-sm-6 mb-4">
            <h5>About Us</h5>
            <p>
              We are a leading e-commerce store offering high-quality products at affordable prices. 
              Shop with confidence and enjoy fast shipping.
            </p>
            <div className="mt-3">
              <a href="/contact" style={{ color: '#adb5bd', marginRight: '15px' }}>Contact Us</a>
              <a href="/about" style={{ color: '#adb5bd' }}>Our Story</a>
            </div>
          </div>

      
          <div className="col-md-3 col-sm-6 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" style={{ color: '#adb5bd' }}>Home</a></li>
              <li><a href="/" style={{ color: '#adb5bd' }}>Products</a></li>
              <li><a href="/productall" style={{ color: '#adb5bd' }}>Categories</a></li>
             
            </ul>
          </div>

       
          <div className="col-md-3 col-sm-6 mb-4">
            <h5>Customer Service</h5>
            <ul className="list-unstyled">
              <li><a href="/shipping" style={{ color: '#adb5bd' }}>Shipping & Delivery</a></li>
              <li><a href="/returns" style={{ color: '#adb5bd' }}>Returns & Refunds</a></li>
              <li><a href="/privacy" style={{ color: '#adb5bd' }}>Privacy Policy</a></li>
              <li><a href="/terms" style={{ color: '#adb5bd' }}>Terms of Service</a></li>
            </ul>
          </div>

        <div className="col-md-3 col-sm-6 mb-4">
            <h5>Follow Us</h5>
            <p>Stay connected for updates and exclusive offers.</p>
            <div className="social-icons">
              <a href="https://facebook.com" style={{ color: '#adb5bd', fontSize: '1.5rem', marginRight: '10px' }}>📘</a>
              <a href="https://twitter.com" style={{ color: '#adb5bd', fontSize: '1.5rem', marginRight: '10px' }}>🐦</a>
              <a href="https://instagram.com" style={{ color: '#adb5bd', fontSize: '1.5rem', marginRight: '10px' }}>📷</a>
              <a href="https://youtube.com" style={{ color: '#adb5bd', fontSize: '1.5rem' }}>📺</a>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <h5>Subscribe to Our Newsletter</h5>
              <p>Get the latest deals and product updates straight to your inbox.</p>
              <form onSubmit={handleNewsletterSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
                <div className="input-group">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ borderRadius: '4px 0 0 4px' }}
                  />
                  <button className="btn btn-primary" type="submit" style={{ borderRadius: '0 4px 4px 0' }}>
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <hr style={{ borderColor: '#495057' }} />
            <div style={{ textAlign: 'center', paddingTop: '10px' }}>
              <p> Your E-Commerce Store. All rights reserved.</p>
              <p style={{ fontSize: '0.9rem', color: '#adb5bd' }}>
                We accept: <span style={{ margin: '0 5px' }}>💳 Visa</span> 
                <span style={{ margin: '0 5px' }}>💳 Mastercard</span> 
                <span style={{ margin: '0 5px' }}>💳 PayPal</span> 
                <span style={{ margin: '0 5px' }}>💳 Apple Pay</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;