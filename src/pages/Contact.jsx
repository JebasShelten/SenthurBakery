import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <div className="contact-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1 className="brand-font">Contact Us</h1>
        <p>We'd love to hear from you.</p>
      </section>

      {/* Contact Info */}
      <section className="contact-info-section">
        <div className="contact-card" data-aos="fade-up" data-aos-delay="100">
          <MapPin size={32} />
          <MapPin size={32} />
          <h3>Visit Us</h3>
          <p>
            123 Bakery Street
            <br />
            Coimbatore, Tamil Nadu
          </p>
        </div>

        <div className="contact-card" data-aos="fade-up" data-aos-delay="200">
          <Phone size={32} />
          <Phone size={32} />
          <h3>Call Us</h3>
          <p>
            +91 98765 43210
            <br />
            +91 87654 32109
          </p>
        </div>

        <div className="contact-card" data-aos="fade-up" data-aos-delay="300">
          <Mail size={32} />
          <Mail size={32} />
          <h3>Email Us</h3>
          <p>
            hello@srisenthurbakery.com
            <br />
            orders@srisenthurbakery.com
          </p>
        </div>

        <div className="contact-card" data-aos="fade-up" data-aos-delay="400">
          <Clock size={32} />
          <Clock size={32} />
          <h3>Opening Hours</h3>
          <p>
            Mon - Sat: 9AM - 9PM
            <br />
            Sunday: Closed
          </p>
        </div>
      </section>

      {/* Form + Image */}
      <section className="contact-main-container">

        <div className="contact-image" data-aos="fade-right" data-aos-duration="800">
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
            alt="Bakery"
          />
        </div>

        <div className="contact-form-container" data-aos="fade-left" data-aos-duration="800">
          <h2 className="brand-font">
            Send us a <span className="highlight-text">Message</span>
          </h2>

          <form className="contact-form">
            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="5"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>

      </section>

      {/* Map */}
      <section className="contact-map" data-aos="zoom-in" data-aos-duration="1000">
        <iframe
          title="Google Map"
          src="https://maps.google.com/maps?q=coimbatore&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>

    </div>
  );
}