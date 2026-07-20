import React from "react";
// import { Features } from "tailwindcss";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PageNavbar from "./components/PageNavbar";
import Features from "./components/Features";
import AIFeatures from "./components/AIFeatures";
import Categories from "./components/Categories";
import Stores from "./components/Stores";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <PageNavbar />
      <Features />
      <AIFeatures />
      <Categories />
      <Stores />
      <CTA />
      <Footer />
    </div>
  );
};

export default App;
