// Replace everything in src/pages/Gallery.jsx with this:
import React from 'react';

// Temporary premium bakery images
const galleryImages = [
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1587241321921-91a834d6d191?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80"
];

export default function Gallery() {
  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <h1 className="brand-font">Our Gallery</h1>
        <p>A feast for the eyes. Explore our fresh bakes, custom cakes, and cozy bakery moments.</p>
      </div>
      
      <div className="gallery-grid">
        {galleryImages.map((src, index) => (
          <div key={index} className="gallery-item" data-aos="fade-up" data-aos-delay={(index % 3) * 150}>
            <img src={src} alt={`Bakery treat ${index + 1}`} />
            {/* Optional elegant overlay on hover */}
            <div className="gallery-overlay">
              <span className="brand-font">Sri Senthur Bakery</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}