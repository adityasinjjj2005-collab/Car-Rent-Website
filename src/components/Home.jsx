import React from "react";
import Hero from "./Hero";
import FeaturedCars from "./Cars";
import Brands from "./Brands";
import VideoSection from "./VideoSection";
import Features from "./About";
import Review from "./Review";
import Contact from "./Contact";
import Footer from "./Footer";

const Home = () => {
  return (
    <div>
      <Hero />
      <Brands />
      <FeaturedCars />
      <VideoSection />
      <Features />
      <Review />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
