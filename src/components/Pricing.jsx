import React from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'Basic Trip Pack',
    price: 'IDR 99K',
    period: '/ Event Trip',
    target: 'Best for local shoppers & casual travel jastip',
    features: [
      '⚡ 14-Day Free Live Trial',
      '🌍 Active Subdomain (brand.kriya.web.id)',
      '📸 Standard Product Catalog (Up to 50 items)',
      '📥 WhatsApp Order Cart Checkout',
      '📊 Automatic Excel Order Aggregator',
      '💬 Standard Developer Support'
    ],
    note: 'Active for 30 days per shopping event',
    cta: 'Start Free Trial',
    accent: false
  },
  {
    name: 'Pro Global Trip',
    price: 'IDR 199K',
    period: '/ Event Trip',
    target: 'Perfect for active importers & premium international jastip',
    features: [
      '⚡ 14-Day Free Live Trial',
      '🔗 Custom Domain Setup (brand.id / brand.com)',
      '🚀 Unlimited Catalog Uploads',
      '🧾 One-Tap Invoicing & Shipping Generator',
      '📸 Image-Enabled Custom Request Box',
      '👑 Priority 24/7 Developer Support'
    ],
    note: 'Active for 45 days per shopping event',
    cta: 'Start Free Trial',
    accent: true
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="subtitle">Risk-Free Pricing</span>
          <h2 className="title">Pay-Per-Trip Event Plans</h2>
          <p className="description">
            No monthly subscription traps. Only pay when you plan a shopping trip. Add the cost to your trip expenses and keep 100% of your margins.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {plans.map((p, idx) => (
            <div key={idx} className={`pricing-card brutal-card ${p.accent ? 'featured' : ''}`}>
              {p.accent && <span className="featured-badge">Highly Recommended 🚀</span>}
              
              <div className="plan-header">
                <h3>{p.name}</h3>
                <p className="plan-target">{p.target}</p>
                <div className="plan-price-box">
                  <span className="plan-price">{p.price}</span>
                  <span className="plan-period">{p.period}</span>
                </div>
              </div>

              <div className="plan-divider"></div>

              <ul className="plan-features">
                {p.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <div className="plan-divider"></div>
              
              <p className="plan-note">⚠️ {p.note}</p>

              <div className="plan-footer">
                <a href="#trial" className={`btn ${p.accent ? 'btn-primary' : 'btn-accent'} plan-btn`}>
                  {p.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;
