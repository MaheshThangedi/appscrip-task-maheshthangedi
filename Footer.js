import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="subscribe">
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from mettā muse.</p>
          <div className="subscribe-input">
            <input placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        <div className="contact">
          <h4>CONTACT US</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>
          <h4>CURRENCY</h4>
          <p>USD $</p>
        </div>
      </div>

      <div className="footer-links">
        <div>
          <h4>metta muse</h4>
          <p>About Us</p>
          <p>Stories</p>
          <p>Artisans</p>
          <p>Boutiques</p>
          <p>Contact Us</p>
        </div>
        <div>
          <h4>QUICK LINKS</h4>
          <p>Orders & Shipping</p>
          <p>Join/Login as a Seller</p>
          <p>Payment & Pricing</p>
          <p>Return & Refunds</p>
          <p>Privacy Policy</p>
        </div>
        <div>
          <h4>FOLLOW US</h4>
          <p>Instagram</p>
          <p>LinkedIn</p>
          <h4 style={{ marginTop: 12 }}>metta muse ACCEPTS</h4>
          <div className="payments">
            <span className="pay">GPay</span>
            <span className="pay">MC</span>
            <span className="pay">PayPal</span>
            <span className="pay">AMEX</span>
            <span className="pay">Apple</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">Copyright © 2023 mettā muse. All rights reserved.</div>
    </footer>
  );
}
