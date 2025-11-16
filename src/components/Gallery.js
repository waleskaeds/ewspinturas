import React from 'react';
import './Gallery.css';

import img1 from '../assets/obra1.jpg';
import img2 from '../assets/obra2.jpg';
import img3 from '../assets/obra3.jpeg';

const Gallery = () => {
  const galleryImages = [
    {
      id: 1,
      url: img1,
      alt: 'Casa pintada'
    },
    {
      id: 2,
      url: img2,
      alt: 'Casa pintada'
    },
    {
      id: 3,
      url: img3,
      alt: 'Geminado pintado'
    }
  ];

  return (
    <section id="galeria" className="gallery">
      <div className="gallery-container">
        <h2 className="gallery-title">Galeria</h2>
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.url} alt={image.alt} className="gallery-image" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

