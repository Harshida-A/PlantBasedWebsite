import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>About GreenAura</h1>
        <p>Your trusted home for plants, flowers & gardening essentials.</p>
      </section>

      <section className="about-content">
        <h2>Our Story</h2>
        <p>
          GreenAura started with a simple belief — **every home deserves a touch 
          of green**. What began as a small plant shop has now grown into a 
          full-range gardening destination trusted by thousands of plant lovers.
        </p>

        <h2>What We Offer</h2>
        <ul>
          <li>Premium indoor & outdoor plants</li>
          <li>Flowering plants & exotic rare species</li>
          <li>Succulents, cacti, bonsai collections</li>
          <li>Eco-friendly planters & pots</li>
          <li>Gardening tools & plant care essentials</li>
          <li>Self-watering planters & accessories</li>
        </ul>

        <h2>Our Mission</h2>
        <p>
          To make plant care simple, joyful, and accessible for all. 
          We believe plants bring life, positivity, and peace to every space.
        </p>

        <h2>Why Choose Us?</h2>
        <ul>
          <li>Healthy nursery-grown plants</li>
          <li>Premium packaging & safe delivery</li>
          <li>Self-watering technology</li>
          <li>Expert plant-care guidance</li>
          <li>Affordable prices + trusted quality</li>
        </ul>
      </section>

    </div>
  );
};

export default AboutUs;
