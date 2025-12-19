import React from "react";
import "./CategoryBar.css";

const categories = [
  { name: "Pothos", img: "https://i.pinimg.com/736x/a7/af/1a/a7af1a1031db07bf408a5091c710259d.jpg" },
  { name: "English Ivy", img: "https://i.pinimg.com/736x/36/d9/93/36d993344127cb57f57e9ad2b0eab1cd.jpg" },
  { name: "Calathea", img: "https://i.pinimg.com/736x/25/bc/50/25bc5046c96f098893627cb2a6ed79f8.jpg" },
  { name: "Fiddle-Leaf Fig", img: "https://i.pinimg.com/1200x/9a/59/38/9a5938ce696fd654a95f946638122265.jpg" },
  { name: "Ponytail Palm", img: "https://i.pinimg.com/1200x/00/7f/76/007f76faadc4b5a6d95eb48e848ea619.jpg" },
  { name: "Snake Plant", img: "https://i.pinimg.com/736x/60/38/18/603818614b4a758c0b023a45bf243621.jpg" },
  { name: "Money Plant", img: "https://i.pinimg.com/1200x/10/04/67/1004675e8c5c17f2d9826bc84b97bf18.jpg" },
  { name: "Moth Orchid", img: "https://i.pinimg.com/736x/61/8c/eb/618cebd60ed25ca50f4f31ffe6cb9fd8.jpg" },
];

export default function CategoryBar() {
  return (
    <div className="category-bar">
         <h2 className="category-heading">Top Plants <br></br>for Indoors</h2><br/>
      {categories.map((cat) => (
        <div className="category-card" key={cat.name}>
          <img src={cat.img} alt={cat.name} />
          <p>{cat.name}</p>
        </div>
      ))}
    </div>
  );
}
