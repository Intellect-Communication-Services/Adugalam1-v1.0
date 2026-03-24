import React from 'react'
import "./Categories.css"
import { useNavigate } from 'react-router-dom';

const Categories = ({ selectedSport, onSelectSport }) => {
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: "Football", icon: "/Football.png" },
    { id: 2, name: "Tennis", icon: "/Tennis.png" },
    { id: 3, name: "Swimming", icon: "/Swimming.png" },
    { id: 4, name: "Volleyball", icon: "/VolleyBall.png" },
    { id: 5, name: "Cricket", icon: "/cricket.png" },
    { id: 6, name: "Badminton", icon: "/Badminton.png" },
  ];

  return (
    <div className="categories-containerr">
      
      <div className="category-headerr">
        <h3>Categories</h3>
        <button className="view-all-btnn" onClick={()=>navigate("/allcategories")}>View all</button>
      </div>

      <div className="category-listt">
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className={`category-itemm ${selectedSport === cat.name ? "active-sport" : ""}`} 
            onClick={() => onSelectSport(cat.name)}
            style={{
                border: selectedSport === cat.name ? "2px solid #18b95c" : "1px solid transparent",
                borderRadius: "12px",
                transform: selectedSport === cat.name ? "scale(1.05)" : "none",
                transition: "all 0.3s ease"
            }}
          >
            <img src={cat.icon} alt={cat.name} />
            <p style={{ fontWeight: selectedSport === cat.name ? "bold" : "normal" }}>{cat.name}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Categories