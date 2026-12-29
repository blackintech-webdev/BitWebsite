import Interested from "../Interested/Interested";
import OurMission from "../OurMission/OurMission";
import React from "react";
import { Link } from "react-router-dom";
import PlaceholderImage from "../PlaceholderImage";
import Hero from "./Hero.jsx";
import OfferSection from '../Home/OfferSection';
import "./Home.css";

function Home() {
  // Function to handle image errors
  const handleImageError = (e) => {
    e.target.style.display = "none";
    e.target.nextElementSibling.style.display = "flex";
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <Hero />
      {/* Offer Section */}
      <OfferSection />

      {/* Our Mission Section */}
      <OurMission />

      {/* Interested Section */}
      <Interested />
    </div>
  );
}

export default Home;
