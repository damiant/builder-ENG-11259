import React from 'react';
import './GridSection.css';

interface GridItemProps {
  title: string;
  subtitle: string;
  image: string;
  theme?: 'light' | 'dark';
  link?: { text: string; url: string };
}

const GridItem: React.FC<GridItemProps> = ({ title, subtitle, image, theme = 'light', link }) => (
  <div className={`grid-item grid-item-${theme}`} style={{ backgroundImage: `url(${image})` }}>
    <div className="grid-item-content">
      <h2 className="grid-item-title">{title}</h2>
      <p className="grid-item-subtitle">{subtitle}</p>
      {link && <a href={link.url} className="grid-item-link">{link.text} &gt;</a>}
    </div>
  </div>
);

interface GridSectionProps {
  items: GridItemProps[];
}

const GridSection: React.FC<GridSectionProps> = ({ items }) => {
  return (
    <section className="grid-section">
      <div className="grid-container">
        {items.map((item, index) => (
          <GridItem key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default GridSection;
