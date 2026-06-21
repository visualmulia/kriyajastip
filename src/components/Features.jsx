import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section id="features" className="section features-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="subtitle">Why Choose Kriya Jastip</span>
          <h2 className="title">Built Specifically for Personal Shoppers</h2>
          <p className="description">
            Running a jastip shouldn't mean spending 6 hours on Excel after a 10-hour walking trip in Bangkok. Here is how we make it effortless.
          </p>
        </div>

        {/* Pain Points vs Solutions Neobrutalist Table */}
        <div className="brutal-card table-card">
          <h3 className="table-title">Old Way vs. Kriya Jastip Way ⚔️</h3>
          <div className="comparison-table">
            <div className="table-header-row">
              <div className="table-col header-col">Challenge / Process</div>
              <div className="table-col header-col red-theme">The Manual Way</div>
              <div className="table-col header-col green-theme">The Kriya Jastip Way</div>
            </div>
            
            <div className="table-body-row">
              <div className="table-col topic-col">Displaying Catalog</div>
              <div className="table-col manual-col">Spamming 200+ photos on WhatsApp groups or IG stories.</div>
              <div className="table-col kriya-col">One single clean link: <strong>brand.kriya.web.id</strong> with organized categories.</div>
            </div>

            <div className="table-body-row">
              <div className="table-col topic-col">Currency & Fee Conversions</div>
              <div className="table-col manual-col">Manually converting THB/Yen to IDR and adding your jastip fee for every query.</div>
              <div className="table-col kriya-col">Enter your exchange rate & fee once. System instantly calculates and displays IDR prices.</div>
            </div>

            <div className="table-body-row">
              <div className="table-col topic-col">Managing Custom Requests</div>
              <div className="table-col manual-col">Losing track of random photo uploads and text queries scattered in chat history.</div>
              <div className="table-col kriya-col">"Custom Request" form allows buyers to upload images & specifications directly to your dashboard.</div>
            </div>

            <div className="table-body-row">
              <div className="table-col topic-col">Shopping at the Wholesale Mall</div>
              <div className="table-col manual-col">Scrolling endlessly through chat histories to count how many bags to buy.</div>
              <div className="table-col kriya-col"><strong>Auto-Aggregated List</strong> tells you the exact counts (e.g. 15 Bags, 30 Boxes) in one screen.</div>
            </div>

            <div className="table-body-row">
              <div className="table-col topic-col">Billing & Shipping</div>
              <div className="table-col manual-col">Manually calculating shipping fee and sending invoices to each buyer one by one.</div>
              <div className="table-col kriya-col">Generate and send clean, itemized invoices with shipping totals in one tap.</div>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="features-grid">
          
          <div className="brutal-card feature-card">
            <span className="feat-emoji">📈</span>
            <h4>Live Exchange Rate Manager</h4>
            <p>Fluctuating currency? Adjust your THB/Yen/Won rate in real-time. The system automatically recalculates every price in the catalog instantly.</p>
          </div>

          <div className="brutal-card feature-card">
            <span className="feat-emoji">💬</span>
            <h4>WhatsApp-First Checkout</h4>
            <p>Orders are formatted into structured, copy-pasteable WhatsApp texts. You get the orders directly in your WA chat, keeping customer relations personal.</p>
          </div>

          <div className="brutal-card feature-card">
            <span className="feat-emoji">📸</span>
            <h4>Image-Enabled Custom Requests</h4>
            <p>Let members request items not in your catalog. They upload an image and specify details. It saves straight to your dashboard order rekap.</p>
          </div>

          <div className="brutal-card feature-card">
            <span className="feat-emoji">📊</span>
            <h4>One-Click Rekap Excel</h4>
            <p>Need data offline? Export your entire booking list, client details, custom requests, and total transaction values into a clean Excel sheet in one tap.</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Features;
