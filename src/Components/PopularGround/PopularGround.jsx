import React, { useEffect, useState } from "react";
import "./PopularGround.css";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:8000";

const PopularGround = ({ selectedSport }) => {
  const navigate = useNavigate();

  const [turfs, setTurfs] = useState([]);
  const [viewAll, setViewAll] = useState(false);
  const [loading, setLoading] = useState(true);

  // Short Location
  const shortLocation = (loc) => {
    if (!loc) return "Location not available";
    return loc.split(",").slice(0, 2).join(", ");
  };

  // Image URL helper
  const getImageUrl = (img) => {
    if (!img) return "/no-image.png";

    let clean = img.replace(/^\/+/, "");
    if (clean.startsWith("media/")) clean = clean.replace("media/", "");

    return `${API_BASE}/media/${clean}`;
  };

  // Fetch popular turfs
  useEffect(() => {
    setLoading(true);

    const params = selectedSport
      ? { params: { game: selectedSport } }
      : {};

    axios
      .get(`${API_BASE}/api/turfs/popular-turfs/`, params)
      .then((res) => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];
        setTurfs(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedSport]);

  const displayedTurfs = viewAll ? turfs : turfs.slice(0, 4);

  // ⭐ UPDATED Game badges parser (MERGED VERSION)
  const renderGameBadges = (games, turf) => {
    if (!games || (Array.isArray(games) && games.length === 0)) {
      return <span className="game-badge">Ground</span>;
    }

    let gamesArray = games;

    // If games is STRING
    if (typeof gamesArray === "string") {
      gamesArray = gamesArray
        .replace(/[\[\]"'`]/g, "") // Remove [ ] " ' `
        .split(/[\/,&;]+/)
        .map((g) => g.trim())
        .filter((g) => g.length > 0);
    }

    // If games is ARRAY
    else if (Array.isArray(gamesArray)) {
      gamesArray = gamesArray
        .flatMap((game) =>
          String(game)
            .replace(/[\[\]"'`]/g, "") // ✅ FIX ADDED HERE
            .split(/[\/,&;]+/)
            .map((g) => g.trim())
            .filter((g) => g.length > 0)
        );
    }

    return gamesArray.map((g, i) => {
      const name =
        g.charAt(0).toUpperCase() + g.slice(1).toLowerCase();

      return (
        <span
          key={i}
          className="game-badge"
          title={name}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/book?turf_id=${turf.id}&game=${name}`);
          }}
        >
          {name}
        </span>
      );
    });
  };

  return (
    <div className="pg-section1">
      <div className="pg-header1">
        <h3>Popular Ground</h3>

        {turfs.length > 4 && (
          <span
            className="view-all1"
            onClick={() => setViewAll(!viewAll)}
          >
            {viewAll ? "Show less" : "View all"}
          </span>
        )}
      </div>

      {loading && <p>Loading grounds...</p>}

      <div className={`pg-container1 ${viewAll ? "grid-view1" : ""}`}>
        {displayedTurfs.map((turf) => (
          <div
            className="pg-card1"
            key={turf.id}
            onClick={() => navigate(`/book?turf_id=${turf.id}`)}
          >
            <div className="pg-img-wrapper">
              <img
                className="pg-img1"
                src={getImageUrl(turf.banner_images?.[0])}
                alt={turf.name}
                onError={(e) => (e.target.src = "/no-image.png")}
              />
            </div>

            <h4>{turf.name}</h4>

            {/* ⭐ GAME NAMES BADGES */}
            <div className="game-names">
              {renderGameBadges(turf.games, turf)}
            </div>

            <div className="loc1">
              <FaMapMarkerAlt size={12} />{" "}
              {shortLocation(turf.location)}
            </div>
          </div>
        ))}
      </div>

      {!loading && turfs.length === 0 && (
        <p style={{ padding: "20px" }}>No grounds available</p>
      )}
    </div>
  );
};

export default PopularGround;