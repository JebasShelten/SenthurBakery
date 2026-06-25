// Location: src/pages/About.jsx
import React from 'react';
import { Heart, Star, Coffee } from 'lucide-react';

export default function About() {
  return (
    <div className="about-page">
      
      {/* 1. About Hero Section */}
      <section className="about-hero" data-aos="fade-in" data-aos-duration="1000">
        <h1 className="brand-font" data-aos="fade-up" data-aos-delay="200">Our Story</h1>
        <p data-aos="fade-up" data-aos-delay="400">Baking memories and sweetening lives since 1995.</p>
      </section>

      {/* 2. The Story Section */}
      <section className="about-story-container">
        <div className="about-text-content" data-aos="fade-right" data-aos-duration="800">
          <h2 className="brand-font">A Tradition of <span className="highlight-text">Taste</span></h2>
          <p>
            What started as a small family kitchen recipe has blossomed into Coimbatore's most loved bakery. 
            At Sri Senthur Bakery, we believe that every celebration deserves a touch of magic, and every ordinary 
            day can be made special with the perfect slice of cake.
          </p>
          <p>
            We source only the finest organic wheat, rich local butter, and premium chocolates to ensure that 
            every bite you take is a masterpiece of flavor.
          </p>
          <div className="signature">
            <span className="brand-font">Sri Senthur Family</span>
          </div>
        </div>

        <div className="about-image-content" data-aos="fade-left" data-aos-duration="1000">
          <img 
            src="https://images.unsplash.com/photo-1587241321921-91a834d6d191?auto=format&fit=crop&w=800&q=80" 
            alt="Bakery Shop Interior" 
            className="blob-image-main" 
          />
        </div>
      </section>

      {/* 3. Values Section (3 Columns) */}
      <section className="about-values">
        <div className="value-card" data-aos="fade-up" data-aos-delay="100">
          <div className="value-icon"><Heart size={32} /></div>
          <h3 className="brand-font">Baked with Love</h3>
          <p>No artificial preservatives. Just pure, wholesome ingredients crafted with passion.</p>
        </div>
        <div className="value-card" data-aos="fade-up" data-aos-delay="250">
          <div className="value-icon"><Star size={32} /></div>
          <h3 className="brand-font">Premium Quality</h3>
          <p>We never compromise on our ingredients, ensuring a premium experience in every bite.</p>
        </div>
        <div className="value-card" data-aos="fade-up" data-aos-delay="400">
          <div className="value-icon"><Coffee size={32} /></div>
          <h3 className="brand-font">Fresh Daily</h3>
          <p>Our ovens are fired up before dawn so you always get the freshest breads and pastries.</p>
        </div>
      </section>

    </div>
  );
}