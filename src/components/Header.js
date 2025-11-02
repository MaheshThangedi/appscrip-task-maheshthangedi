import React from "react";

export default function Header() {
  return (
    <header>
      <div className="header-top">
        <div className="mini-bar">Free shipping over $50</div>
      </div>

      <div className="header-main">
        <div className="header-left">
          <button className="hamburger" aria-label="open menu">☰</button>
          <div className="brand-mark">◇</div>
        </div>

        <div className="logo">LOGO</div>

        <div className="header-right">
          <div className="icons">🔍 🤍 🛒 👤</div>
          <div className="lang">ENG ▾</div>
        </div>
      </div>

      <nav className="main-nav" role="navigation" aria-label="main menu">
        <button>SHOP</button>
        <button>SKILLS</button>
        <button>STORIES</button>
        <button>ABOUT</button>
        <button>CONTACT US</button>
      </nav>
    </header>
  );
}
