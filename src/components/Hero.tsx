import React from 'react';
import './Hero.css';

interface HeroProps {
  title: string;
  subtitle: string;
  image: string;
  theme?: 'light' | 'dark';
  primaryLink?: { text: string; url: string };
  secondaryLink?: { text: string; url: string };
}

const Hero: React.FC<HeroProps> = ({ 
  title, 
  subtitle, 
  image, 
  theme = 'light',
  primaryLink,
  secondaryLink
}) => {
  return (
    <section className={`hero hero-${theme}`} style={{ backgroundImage: `url(${image})` }}>
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
        <div className="hero-links">
          {primaryLink && <a href={primaryLink.url} className="hero-link primary">{primaryLink.text} &gt;</a>}
          {secondaryLink && <a href={secondaryLink.url} className="hero-link secondary">{secondaryLink.text} &gt;</a>}
        </div>
      </div>
    </section>
  );
};

export default Hero;
