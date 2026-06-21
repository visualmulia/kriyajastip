import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container animate-fade-up">
        
        {/* Left Side: Copywriting */}
        <div className="hero-content">
          <div className="badge-new">⚡ VERSION 2.0 IS LIVE</div>
          <h1 className="hero-title">
            Ditch the Excel. Stop Spamming Chats. Run Your <span className="highlight-purple">Jastip Business</span> on Auto-Pilot!
          </h1>
          <p className="hero-description">
            Get your own professional booking page, allow members to order from a beautiful catalog (or request custom items), and get a fully aggregated shopping list. All synced directly via WhatsApp.
          </p>
          
          <div className="hero-cta-group">
            <a href="#trial" className="btn btn-primary hero-btn">
              Create Your Trip Now ➔
            </a>
            <a href="https://jastipfitri.kriya.web.id" target="_blank" rel="noopener noreferrer" className="btn btn-accent hero-btn-demo">
              View Demo Site 👁️
            </a>
          </div>

          <div className="hero-trust-indicators">
            <div className="indicator">
              <strong>100%</strong>
              <span>WhatsApp-First</span>
            </div>
            <div className="indicator">
              <strong>80%</strong>
              <span>Time Saved</span>
            </div>
            <div className="indicator">
              <strong>IDR 0</strong>
              <span>Upfront Cost</span>
            </div>
          </div>
        </div>

        {/* Right Side: Brutalist Interactive UI Mockup */}
        <div className="hero-visual">
          <div className="mockup-window brutal-card">
            <div className="mockup-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
              <span className="mockup-url">jastipfitri.kriya.web.id</span>
            </div>
            
            <div className="mockup-body">
              {/* Trip Active Badge */}
              <div className="mockup-trip-info">
                <h4>✈️ Bangkok Trip Active</h4>
                <p>Order Deadline: June 25, 2026</p>
              </div>

              {/* Sample Product item */}
              <div className="mockup-product-item brutal-card">
                <span className="product-emoji">🎒</span>
                <div className="product-details">
                  <h5>Gentle Woman Tote Bag</h5>
                  <p>THB 390 ➔ <strong>IDR 245.000</strong></p>
                </div>
                <span className="product-badge">Best Seller</span>
              </div>

              {/* Shopping Aggregator list simulation */}
              <div className="mockup-aggregator brutal-card">
                <h5>📊 Fitri's Auto-Aggregated List</h5>
                <div className="aggregator-rows">
                  <div className="agg-row">
                    <span>Gentle Woman Tote Bag</span>
                    <strong>18 Pcs</strong>
                  </div>
                  <div className="agg-row">
                    <span>Care Bears Plush Doll</span>
                    <strong>7 Pcs</strong>
                  </div>
                  <div className="agg-row">
                    <span>ChaTraMue Green Tea Pack</span>
                    <strong>45 Pcs</strong>
                  </div>
                </div>
                <div className="agg-footer">
                  <span>Total Items to Buy: <strong>70 Pcs</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
