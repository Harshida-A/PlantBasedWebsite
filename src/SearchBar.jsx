import React, { useState } from "react";
import "./SearchBar.css";

const plantSuggestions = [
  "Indoor Plants",
  "Outdoor Plants",
  "Succulents",
  "Bonsai",
  "Peace Lily",
  "Snake Plant",
  "Money Plant",
  "Aloe Vera",
  "Spider Plant",
  "Cactus",
  "Self-Watering Planters",
  "Flowering Plants",
];

const topPicks = [
  { name: "Snake Plant", img: "https://i.pinimg.com/736x/ad/9f/f5/ad9ff5303f28b17f53872e9838a83de9.jpg" },
  { name: "Water Lily", img: "https://i.pinimg.com/1200x/30/99/a1/3099a17666c41442eef38b1ab9a8ac7c.jpg" },
  { name: "Aloe Vera", img: "https://i.pinimg.com/736x/24/ad/e9/24ade9506c6b7d4afae53d8a928f3778.jpg" },
  { name: "Lavender", img: "https://i.pinimg.com/736x/8a/06/b9/8a06b92ca8ce74673e8f33883d439334.jpg" },
  { name: "Money Plant", img: "https://i.pinimg.com/1200x/10/04/67/1004675e8c5c17f2d9826bc84b97bf18.jpg" },
];

const explorePlants = [
  "https://i.pinimg.com/1200x/3c/04/72/3c04729cd814e2e26e5a8b1612847f98.jpg",
  "https://i.pinimg.com/1200x/b0/70/bb/b070bbb968ff0625b32ccd2a68eedb52.jpg",
  "https://i.pinimg.com/736x/24/ad/e9/24ade9506c6b7d4afae53d8a928f3778.jpg",
  "https://i.pinimg.com/736x/8a/06/b9/8a06b92ca8ce74673e8f33883d439334.jpg",
  "https://i.pinimg.com/1200x/10/04/67/1004675e8c5c17f2d9826bc84b97bf18.jpg",
  "https://i.pinimg.com/736x/1f/2d/3a/1f2d3a5f689a4e3b4a6a22d9e5bc1a8d.jpg"
];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filtered = plantSuggestions.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % explorePlants.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? explorePlants.length - 1 : prev - 1
    );
  };

  return (
    <div className="search-page">

      {/* ---------- TOP HALF (BACKGROUND + SEARCH) ---------- */}
      <div className="search-top-half">
        <div className="search-container">
          <div className={`search-box ${focused ? "active" : ""}`}>
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search plants, pots, tools..."
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {focused && query && (
            <div className="suggestions">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <div key={item} className="suggestion-item">
                    {item}
                  </div>
                ))
              ) : (
                <div className="no-results">No results found</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ---------- BOTTOM HALF (TOP PICKS + EXPLORE) ---------- */}
      <div className="search-bottom-half">

        {/* Top Picks Section */}
        <div className="top-picks-box">
          <h3>Top Picks</h3>
          <div className="top-picks-grid">
            {topPicks.map((plant) => (
              <div className="pick-card" key={plant.name}>
                <img src={plant.img} alt={plant.name} />
                <p>{plant.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Explore Section (Slider) */}
        <div className="explore-section">
          <h3>Explore</h3>
          <div className="explore-slider">
            <button onClick={prevSlide} className="slider-btn">◀</button>
            <img src={explorePlants[currentIndex]} alt={`Explore ${currentIndex}`} />
            <button onClick={nextSlide} className="slider-btn">▶</button>
          </div>
        </div>

      </div>
    </div>
  );
}
