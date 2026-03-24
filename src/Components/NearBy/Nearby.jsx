import { useState, useEffect } from "react";
import "./Nearby.css";
import {
  FaFutbol,
  FaTableTennis,
  FaBasketballBall,
  FaVolleyballBall,
  FaSwimmer,
  FaFootballBall,
  FaGolfBall,
} from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000/api/turfs/";

// ✅ Game → Icon mapping
const gameIcons = {
  "Cricket": <FaFootballBall />,
  "Football": <FaFutbol />,
  "Badminton": <FaTableTennis />,
  "Tennis": <FaTableTennis />,
  "Swimming": <FaSwimmer />,
  "Volleyball": <FaVolleyballBall />,
  "Basketball": <FaBasketballBall />,
  "Golf": <FaGolfBall />,
  "Kabaddi": <FaFootballBall />, // fallback icon
};
const Nearby = () => {
  const navigate = useNavigate();

  const [viewAll, setViewAll] = useState(false);
  const [nearbyGrounds, setNearbyGrounds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // ✅ Helper — Short Location (MAIN FIX)
  const shortLocation = (loc) => {
    if (!loc) return "Location not available";
    return loc.split(",").slice(0, 2).join(", ");
  };

  // ✅ Get User Location (City → GPS)
  useEffect(() => {
    const getLocation = () => {
      const cityLat = localStorage.getItem("latitude");
      const cityLng = localStorage.getItem("longitude");

      if (cityLat && cityLng) {
        setUserLocation({
          lat: parseFloat(cityLat),
          lng: parseFloat(cityLng),
        });
        return;
      }

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        });
      }
    };

    getLocation();

    const handleLocationChange = () => {
      const cityLat = localStorage.getItem("latitude");
      const cityLng = localStorage.getItem("longitude");

      if (cityLat && cityLng) {
        setUserLocation({
          lat: parseFloat(cityLat),
          lng: parseFloat(cityLng),
        });
      }
    };

    window.addEventListener("locationChange", handleLocationChange);
    return () =>
      window.removeEventListener(
        "locationChange",
        handleLocationChange
      );
  }, []);

  // ✅ Distance Calculation
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  // ✅ Image Helper
  const getImageUrl = (img) => {
    if (!img) return "/placeholder.jpg";
    if (img.startsWith("http")) return img;
    return `http://localhost:8000${img}`;
  };

  // ✅ Fetch Turfs
  useEffect(() => {
    if (!userLocation) return;

    const fetchTurfs = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("access");

        const headers = {
          "Content-Type": "application/json",
        };

        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(API_URL, { headers });
        const data = await res.json();

        const turfs = Array.isArray(data.results)
          ? data.results
          : Array.isArray(data)
          ? data
          : [];

        let mappedTurfs = turfs.map((turf) => {
          let distance = "Nearby";
          let distanceValue = 9999;

          if (turf.latitude && turf.longitude) {
            distanceValue = calculateDistance(
              userLocation.lat,
              userLocation.lng,
              turf.latitude,
              turf.longitude
            );

            distance = `${distanceValue.toFixed(1)} km`;
          }

        return {
  id: turf.id,
  title: turf.name || "Unknown Turf",
  location: shortLocation(turf.location),

  // ⭐ IMPORTANT — ADD THIS
  games: turf.games || [],

  distance,
  distanceValue,
  image:
    turf.banner_images?.[0] ||
    turf.gallery_images?.[0] ||
    "/placeholder.jpg",
  price: turf.price_per_hour || 0,
};
        });

        mappedTurfs.sort(
          (a, b) => a.distanceValue - b.distanceValue
        );

        setNearbyGrounds(mappedTurfs);
      } catch (err) {
        setError("Failed to load turfs.");
      } finally {
        setLoading(false);
      }
    };

    fetchTurfs();
  }, [userLocation]);

  return (
    <div className="nb-section1">
      <div className="nb-header1">
        <h3>Nearby you</h3>
        <span
          className="view-all1"
          onClick={() => setViewAll(!viewAll)}
        >
          {viewAll ? "Show less" : "View all"}
        </span>
      </div>

      {loading && <p>Loading turfs...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <div
          className={`nb-container1 ${
            viewAll ? "grid-view1" : ""
          }`}
        >
          {nearbyGrounds.length === 0 ? (
            <p>No turfs available</p>
          ) : (
            nearbyGrounds.map((gr) => (
              <div
                className="nb-card1"
                key={gr.id}
                onClick={() => {
                  const token =
                    localStorage.getItem("access");
                  navigate(
                    token
                      ? `/book?turf_id=${gr.id}`
                      : "/login"
                  );
                }}
              >
                <div className="img-wrapper1">
                  <img
                    src={getImageUrl(gr.image)}
                    className="nb-img1"
                    alt={gr.title}
                    onError={(e) =>
                      (e.target.src =
                        "/placeholder.jpg")
                    }
                  />
                  <span className="distance1">
                    {gr.distance}
                  </span>
                </div>
                <h4>{gr.title}</h4>
      <div className="game-names">
  {gr.games && gr.games.length > 0 ? (() => {
    let gamesArray = gr.games;

    // If API sends string like '["Football", "Cricket"]' — clean and parse
    if (typeof gamesArray === "string") {
      // Strip [ ] " ' characters, then split by comma
      gamesArray = gamesArray
        .replace(/[\[\]"']/g, "")
        .split(",")
        .map((g) => g.trim())
        .filter((g) => g);
    }

    return gamesArray
      .flatMap((gameStr) =>
        typeof gameStr === "string"
          ? gameStr
              .replace(/[\[\]"']/g, "") // clean stray quotes/brackets per item
              .split(/[\/,&]/)
              .map((g) => g.trim())
          : []
      )
      .filter((g) => g)
      .map((g, i) => {
        const name = g.charAt(0).toUpperCase() + g.slice(1).toLowerCase();
        return (
          <span key={i} className="game-badge">
            {name}
          </span>
        );
      });
  })() : (
    <span className="game-badge">Ground</span>
  )}
</div>

    <div className="loc1"><FaMapMarkerAlt size={12} />{" "}{gr.location}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Nearby;