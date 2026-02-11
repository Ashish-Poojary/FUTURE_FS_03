import React from 'react';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-image">
        <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" alt="Concu Interior" />
      </div>
      <div className="about-text">
        <h2>The Concu Experience</h2>
        <p>
          At Concu, we believe that every dessert tells a story. From our signature macarons 
          to our single-origin coffees, everything is crafted with precision and love. 
          Step into our elegant space and treat yourself to a moment of luxury.
        </p>
        <button className="btn-secondary">Read Our Story</button>
      </div>
    </section>
  );
}

export default About;