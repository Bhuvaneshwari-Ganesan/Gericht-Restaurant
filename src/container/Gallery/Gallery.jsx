import React from 'react';
import { BsInstagram, BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';

import { SubHeading } from '../../components';
import { images } from '../../constants';

import './Gallery.css';

const galleryImages = [images.gallery01, images.gallery02, images.gallery03, images.gallery04];

const Gallery = () => {

  const scrollRef = React.useRef(null);
  
  const scroll = (direction) => {
    const { current } = scrollRef;

    if(direction === 'left'){
      current.scrollLeft -= 300;
    } else{
      current.scrollLeft += 300;
    }
  }

  return(
      <div className="app__gallery flex__center">
        <div className="app__gallery-content">
          <SubHeading title="Instagram" />
          <h1 className="headtext__cormorant">Photo Gallery</h1>
          <p className="p__opensans" style={{color: '#AAA', marginTop: '2rem'}}>A visual journey through our finest moments, crafted dishes, and unforgettable experiences. 
            A glimpse into our kitchen, our craft, and the memories we create. Step inside our world of flavor and elegance.</p>
        
          <button type="button" className="custom__button">View More</button>
        </div>

        <div className="app__gallery-images">
            <div className="app__gallery-images_container" ref={scrollRef}>
              {galleryImages.map((image, index) => (
                <div className="app__gallery-images_card flex__center" key={`gallery_image-${index + 1}`}>
                  <img src={image} alt="gallery" />
                  <BsInstagram className="gallery__image-icon"/>
                </div>
              ))}
            </div>
            <div className="app__gallery-images_arrows">
                <BsArrowLeftShort className="gallery__arrow-icon" onClick={() => scroll('left')} />
                <BsArrowRightShort className="gallery__arrow-icon" onClick={() => scroll('right')} />
            </div>
        </div>

      </div>

  );
  
 
}

export default Gallery;
