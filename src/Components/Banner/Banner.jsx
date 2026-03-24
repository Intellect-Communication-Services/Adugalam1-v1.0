import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Banner.css";

export default function Banner() {
  const navigate = useNavigate();
  const location = useLocation();
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const startX = useRef(0);

  const API_BASE = "http://127.0.0.1:8000/api"; // Adjust if necessary

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const response = await axios.get(`${API_BASE}/banners/`);
      if (response.data && response.data.length > 0) {
        const visibleBanners = response.data.filter(
          (b) => b.is_active && (b.category === "all" || b.category === location.pathname)
        ).sort((a, b) => a.priority - b.priority);
        setSlides(visibleBanners.length > 0 ? visibleBanners : response.data);
      } else {
        // Fallback default slides if no banners in DB
        setSlides([
          {
            title: "Quick ground booking !",
            text: "Browse, book, and enjoy fun family moments.",
            button_text: "Book now",
            image: "/banner4.jpg",
            link_path: "/Bookhome",
          },
          {
            title: "Sports Event Booking !",
            text: "Find and book your favorite events.",
            button_text: "Shop Now",
            image: "/banner2.jpg",
            link_path: "/shop",
          },
          {
            title: "Tournament Registration !",
            text: "Join and participate in tournaments.",
            button_text: "Partner with us",
            image: "/banner1.jpg",
            link_path: "/partner",
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching banners:", error);
      // Fallback - apply same filter logic if fallback has category/priority
      const fallbackBanners = [{
          title: "Quick ground booking !",
          text: "Browse, book, and enjoy fun family moments.",
          button_text: "Book now",
          image: "/banner4.jpg",
          link_path: "/Bookhome",
          category: "all",
          is_active: true,
          priority: 1
        }];
      const visibleFallback = fallbackBanners.filter(
        (b) => b.is_active && (b.category === "all" || b.category === location.pathname)
      ).sort((a, b) => a.priority - b.priority);
      setSlides(visibleFallback);
    }
    setLoading(false);
  };

  /* Auto slide */
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides]);

  const nextSlide = () => {
    if (slides.length > 0) {
      setIndex((prev) => (prev + 1) % slides.length);
    }
  };

  const prevSlide = () => {
    if (slides.length > 0) {
      setIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }
  };

  /* Mouse drag */
  const handleMouseDown = (e) => {
    startX.current = e.clientX;
  };

  const handleMouseUp = (e) => {
    const diff = startX.current - e.clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
  };

  /* Touch swipe */
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
  };

  if (loading || slides.length === 0) {
    return <div className="banner-wrapper" style={{ height: "400px", background: "#f0f0f0" }}></div>;
  }

  return (
    <div className="banner-wrapper">
      <div
        className="banner"
        style={{ backgroundImage: `url(${slides[index].image})` }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="banner-overlay">
          <div className="banner-content">
            <h2>{slides[index].title}</h2>
            <p>{slides[index].text}</p>
            <button onClick={() => navigate(slides[index].link_path)}>
              {slides[index].button_text}
            </button>
          </div>
        </div>
      </div>

      {/* 🔘 Dots OUTSIDE banner */}
      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${index === i ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}