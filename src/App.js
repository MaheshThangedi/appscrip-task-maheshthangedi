import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import PLPPage from "./components/PLPPage";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app-root">
      <Header />
      <HeroSection />
      <PLPPage />
      <Footer />
    </div>
  );
}
