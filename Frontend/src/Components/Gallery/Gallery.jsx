import React, { useState } from 'react';
import './Gallery.css';
import { GrGallery } from "react-icons/gr";

import pic1 from '../../assets/pic1.png';
import pic2 from '../../assets/pic2.png';
import pic3 from '../../assets/pic3.png';
import pic4 from '../../assets/pic4.png';
import pic5 from '../../assets/pic5.png';
import aboutImg from '../../assets/about-img.png';
import heroImg from '../../assets/Herosection.png';

import room1 from '../../assets/room1.png';
import room2 from '../../assets/room2.png';
import room3 from '../../assets/room3.png';
import room4 from '../../assets/room4.png';
import room5 from '../../assets/room5.png';
import room6 from '../../assets/room6.png';
import room7 from '../../assets/room7.png';
import room8 from '../../assets/room8.png';
import room9 from '../../assets/room9.png';

const gallerySections = [
  {
    id: 'resort-views',
    title: 'Resort Views',
    images: [pic1, pic2, pic3, pic4],
  },
  {
    id: 'luxury-suites',
    title: 'Luxury Suites',
    images: [room1, room2, room3, room4],
  },
  {
    id: 'rooms-interiors',
    title: 'Rooms & Interiors',
    images: [room5, room6, room7, room8],
  },
  {
    id: 'serenity-escapes',
    title: 'Serenity & Escapes',
    images: [pic5, aboutImg, heroImg, room9],
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const scrollToGallery = () => {
    const el = document.getElementById('gallery-sections-start');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      <div className='gallery-hero-div mb-5'>
        <span style={{ fontWeight: "bold", borderBottom: "3px solid #C89B3C" }}>
          GALLERY
        </span>
        <b>Moment of Luxury Captured <span>Beautifully</span></b>
        <p>Explore the beauty of Armonia Resort & Spa Through our curated gallery.</p>
        <button type='button' onClick={scrollToGallery}>
          <GrGallery style={{ color: '#C89B3C' }} /> View All Photos
        </button>
      </div>

      <hr id='gallery-sections-start' style={{ width: '90%', justifySelf: 'center', color: '#C89B3C' }} />

      {gallerySections.map((section) => (
        <div className='gallery-img-div' key={section.id} id={section.id}>
          <div className='gallery-img-head'>
            <h3>{section.title}</h3>
            <button
              type='button'
              className='gallery-view-link'
              onClick={() => setSelectedImage(section.images[0])}
            >
              Preview <i className="bi bi-arrow-right"></i>
            </button>
          </div>

          <div className='gallery-img-grid mt-3 mb-5'>
            {section.images.map((imgSrc, idx) => (
              <img
                key={`${section.id}-${idx}`}
                src={imgSrc}
                alt={`${section.title} ${idx + 1}`}
                onClick={() => setSelectedImage(imgSrc)}
              />
            ))}
          </div>
        </div>
      ))}

      {selectedImage && (
        <div className='gallery-lightbox' onClick={() => setSelectedImage(null)}>
          <div className='gallery-lightbox-inner' onClick={(e) => e.stopPropagation()}>
            <button
              type='button'
              className='gallery-lightbox-close'
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
            <img src={selectedImage} alt='Selected resort preview' />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
