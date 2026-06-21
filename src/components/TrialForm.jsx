import React, { useState } from 'react';
import './TrialForm.css';

const TrialForm = () => {
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    igUsername: '',
    destination: 'Bangkok 🇹🇭',
    date: '',
    subdomain: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.whatsapp || !form.destination || !form.subdomain) {
      alert('Please fill in all required fields.');
      return;
    }

    const cleanSubdomain = form.subdomain.toLowerCase().replace(/[^a-z0-9]/g, '');

    const msg = `Hello Kriya Web Studio ⚡
I would like to activate my 14-Days Free Trial for Kriya Jastip:

*Trip Details:*
• Owner Name: ${form.name}
• Contact WA: ${form.whatsapp}
• IG Username: @${form.igUsername || '-'}
• Destination: ${form.destination}
• Planned Trip Date: ${form.date || 'TBA'}
• Requested Subdomain: ${cleanSubdomain}.kriya.web.id

Please verify and activate my demo trip database. Thank you!`;

    const myWA = '6281289653355'; // Kriya Web Studio Owner WA
    const url = `https://wa.me/${myWA}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="trial" className="section trial-section">
      <div className="container">
        
        <div className="trial-grid">
          
          {/* Left Column: Form Info */}
          <div className="trial-info-card text-left">
            <span className="subtitle-form">Claim Trial</span>
            <h2 className="trial-title">Start Your 14-Days Free Trial</h2>
            <p className="trial-desc">
              Get full access to your custom jastip subdomain. Setup your products, test the WhatsApp checkout, and preview your dashboard. **No credit card required.**
            </p>
            
            <div className="trial-perks">
              <div className="perk">
                <span className="perk-icon">⚡</span>
                <div>
                  <h4>Instant Subdomain Activation</h4>
                  <p>Your catalog will be hosted at [brand].kriya.web.id within minutes.</p>
                </div>
              </div>
              
              <div className="perk">
                <span className="perk-icon">📱</span>
                <div>
                  <h4>100% Fully Functional Demo</h4>
                  <p>Test the full ordering flow, WhatsApp checkout, and dashboard rekap.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Brutalist Form */}
          <div className="trial-form-container brutal-card">
            <h3>Configure Your Jastip Page</h3>
            <p className="form-sub-desc">Claim your trial booking system instantly via WhatsApp.</p>
            
            <form onSubmit={handleSubmit} className="brutal-form">
              <div className="form-group-kriya">
                <label htmlFor="name">Your Name / Brand Owner</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="e.g. Fitri Ananda"
                  value={form.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row-kriya">
                <div className="form-group-kriya">
                  <label htmlFor="whatsapp">WhatsApp Number</label>
                  <input 
                    type="tel" 
                    id="whatsapp" 
                    name="whatsapp" 
                    placeholder="e.g. 081289653355"
                    value={form.whatsapp}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group-kriya">
                  <label htmlFor="igUsername">Instagram Username</label>
                  <input 
                    type="text" 
                    id="igUsername" 
                    name="igUsername" 
                    placeholder="e.g. jastipfitri"
                    value={form.igUsername}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row-kriya">
                <div className="form-group-kriya">
                  <label htmlFor="destination">Next Trip Destination</label>
                  <select 
                    id="destination" 
                    name="destination"
                    value={form.destination}
                    onChange={handleInputChange}
                  >
                    <option value="Bangkok 🇹🇭">Bangkok 🇹🇭</option>
                    <option value="Japan 🇯🇵">Japan 🇯🇵</option>
                    <option value="South Korea 🇰🇷">South Korea 🇰🇷</option>
                    <option value="Singapore 🇸🇬">Singapore 🇸🇬</option>
                    <option value="Australia 🇦🇺">Australia 🇦🇺</option>
                    <option value="Custom Trip">Custom/Other</option>
                  </select>
                </div>

                <div className="form-group-kriya">
                  <label htmlFor="date">Planned Trip Date</label>
                  <input 
                    type="date" 
                    id="date" 
                    name="date"
                    value={form.date}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group-kriya">
                <label htmlFor="subdomain">Requested Subdomain URL</label>
                <div className="subdomain-input-box">
                  <input 
                    type="text" 
                    id="subdomain" 
                    name="subdomain" 
                    placeholder="e.g. jastipfitri"
                    value={form.subdomain}
                    onChange={handleInputChange}
                    required
                  />
                  <span className="subdomain-suffix">.kriya.web.id</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-submit-trial">
                Claim My 14-Days Free Trial ➔
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default TrialForm;
