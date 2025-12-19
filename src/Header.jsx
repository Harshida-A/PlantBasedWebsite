import React from "react";
import "./Header.css";
import CategoryBar from "./CategoryBar";


function Header() {
  return (
    <header className="header-container">
      <div className="top-bar">
        <span>Free Shipping Worldwide*</span>
      </div>

      <div className="header-main">
        <nav className="nav-left">
          <a href="/shop">Shop</a>
          <a href="/blog">Blog</a>
          <a href="/about">About Us</a>
          <a href="/">Home</a>
        </nav>

        <div className="site-name">GreenAura</div>

        <nav className="nav-right">
          <a href="/login">Log In</a>
          <a href="/search">Search</a>
          <a href="/cart">Cart (0)</a>
        </nav>
      </div>
    </header>
  );
}

export function HeroSection() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            This Planter
            <br /> Self-Waters!
          </h1>
          <p>Self-watering for optimal hydration. Thriving plants, less guesswork.</p>
          <button className="hero-btn">NEVER KILL YOUR PLANTS AGAIN</button>
        </div>
      </section>
      <CategoryBar />

      {/* Category Buttons with Hover Videos */}
      <section className="category-buttons-section">
        <div className="plant-buttons">

          <button className="plant-btn">
            Indoor Plants
            <video className="btn-video" src="/videos/indoor.mp4" muted loop autoPlay></video>
          </button>

          <button className="plant-btn">
            Outdoor Plants
            <video className="btn-video" src="/videos/outdoor.mp4" muted loop autoPlay></video>
          </button>

          <button className="plant-btn">
            Succulents & Cacti
            <video className="btn-video" src="/videos/succulent.mp4" muted loop autoPlay></video>
          </button>

          <button className="plant-btn">
            Flowering Plants
            <video className="btn-video" src="/videos/flowering.mp4" muted loop autoPlay></video>
          </button>

          <button className="plant-btn">
            Soil & Fertilizers
            <video className="btn-video" src="/videos/exotic.mp4" muted loop autoPlay></video>
          </button>

           <button className="plant-btn">
            Exotic & Rare
            <video className="btn-video" src="/videos/exotic.mp4" muted loop autoPlay></video>
          </button>

           <button className="plant-btn">
            Pots & Planters
            <video className="btn-video" src="/videos/exotic.mp4" muted loop autoPlay></video>
          </button>

           <button className="plant-btn">
            Gardening Tools
            <video className="btn-video" src="/videos/exotic.mp4" muted loop autoPlay></video>
          </button>

        </div>
      </section>
    </>
  );
}

export default Header;
