import React from 'react';

import './Header.css';
import {images} from '../../constants';
import { SubHeading } from '../../components';

const Header = () => (
  <div className="app__header app__wrapper section__padding" id="home">
    <div className="app__wrapper_info">
        <SubHeading title="Chase the new flavour" />
        <h1 className="app__header-h1">The Key to Fine Dining</h1>
        <p className="p__opensans" style={{margin:'2rem 0'}}>Exceptional food, expert craftsmanship, and an ambiance that feels like home.
Every detail is designed to transport a world of luxury
Join us for dining experience that goes beyond expectation.</p>
<button type="button" className="custom__button">Explore Menu</button>
    </div>
    <div className="app__wrapper_img">
    <img src={images.welcome} alt="headerimage" />
    </div>
  </div>
);

export default Header;
