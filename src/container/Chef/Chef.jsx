import React from 'react';
import { SubHeading } from '../../components';
import { images } from '../../constants'

import './Chef.css';

const Chef = () => (
  <div className="app__bg app__wrapper section__padding">
   <div className="app__wrapper_img app__wrapper_img-reverse">
    <img src={images.chef} alt="chef" />
   </div>
   <div className="app__wrapper_info">
      <SubHeading title="Chef's Word"/>
        <h1 className="headtext__cormorant">What we believe in</h1>
        <div className="app__chef-content">
          <div className="app__chef-content_quote">
            <img src={images.quote} alt="quote" />
            <p className="p__opensans">We believe in honoring ingredients, perfecting every plate, and crafting experiences that linger far beyond the meal.
            </p>
          </div>
          <p className="p__opensans">We create moments that bring people together the best meals are shared, savored, and never forgotten. Passion, precision, and creativity guide everything we do.</p>
        </div>
        <div className="app__chef-sign">
          <p>Kevin Luo</p>
          <p className=" p__opensans">Chef & Founder</p>
          <img src={images.sign} alt="sign" />
        </div>
   </div>
  </div>
);

export default Chef;
