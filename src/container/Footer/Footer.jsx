import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { FooterOverlay, Newsletter } from '../../components';
import {images} from '../../constants';
import './Footer.css';

const Footer = () => (
  <div className="app__footer section__padding"> 
    <FooterOverlay/>
    <Newsletter/>


    <div className="app__footer-links">

      <div className="app__footer-links_contact" >
        <h1 className="app__footer-headtext">Contact Us</h1>
        <p className="p__opensans">45 Arcot Road, Race Course,
        CBE, TN – 641018</p>
        <p className="p__opensans">+91 98765 43210</p>
        <p className="p__opensans">+91 88765 43211</p>
      </div>

      <div className="app__footer-links_logo">
      <img src={images.gericht} alt="footer_logo" />
      <p className="p__opensans">"The best way to find yourself is to lose yourself in the service of others."</p>
      <img src={images.spoon} alt="spoon" className="spoon__img" style={{marginTop: '15px'}} />
      <div className="app__footer-links_icons">
        <FiFacebook/>
        <FiTwitter/>
        <FiInstagram/>
      </div>

      </div>

      <div className="app__footer-links_work">
        <p className="app__footer-headtext">Working Hours</p>
        <p className="p__opensans">Open daily: </p>
        <p className="p__opensans">09:00 AM - 10:00 PM</p>
     
      </div>

    </div>

    <div className="footer__copyright">
        <p className="p__opensans">2021 Gericht. All Rights reserved.</p>
    </div>
  </div>
);

export default Footer;
