import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your table request has been received.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="form-container">
        <h2>Reserve Your Spot</h2>
        <p>Planning a meeting or a date? Let us know.</p>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={handleInputChange} 
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            value={formData.email} 
            onChange={handleInputChange} 
            required 
          />
          <textarea 
            name="message" 
            placeholder="How many people? Any special requests?" 
            value={formData.message} 
            onChange={handleInputChange} 
            rows="4"
          ></textarea>
          <button type="submit" className="btn-primary full-width">Confirm Reservation</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;