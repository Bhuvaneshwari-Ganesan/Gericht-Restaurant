import React from 'react';

import { images } from '../../constants';
import './AboutUs.css';

const AboutUs = () => (
  <div className="app__aboutus app__bg flex__center section__padding" id="about">
    <div className="app__aboutus-overlay flex__center">
      <img src={images.G} alt="g letter background" />
    </div>

    <div className="app__aboutus-content flex__center">
      {/* About Us Section */}
      <div className="app__aboutus-content_about">
        <h1 className="headtext__cormorant">About Us</h1>
        <img src={images.spoon} alt="about_spoon" className="spoon__img" />
        <p className="p__opensans">
        We craft more than meals — we create moments.
        With seasonal ingredients, refined flavors, and service,
        our passion is bringing people together through unforgettable dining.
        Welcome to a place where every detail matters. 
      
        </p>
        <button type="button" className="custom__button">Know More</button>
      </div>

      {/* Center Knife Image */}
      <div className="app__aboutus-content_knife flex__center">
        <img src={images.knife} alt="about_knife" />
      </div>

      {/* Our History Section */}
      <div className="app__aboutus-content_history">
        <h1 className="headtext__cormorant">Our History</h1>
        <img src={images.spoon} alt="history_spoon" className="spoon__img" />
        <p className="p__opensans">
        Born from a love of exceptional cuisine and heartfelt hospitality with a simple vision.
        We’ve grown through passion, precision, and a commitment to excellence.
        Every plate tells part of our story — and it’s still being written.


        </p>
        <button type="button" className="custom__button">Know More</button>
      </div>
    </div>
  </div>
);

export default AboutUs;
