import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GridSection from './components/GridSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  const gridItems = [
    {
      title: "Husky Adventure",
      subtitle: "Born to run. Built for the cold.",
      image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=1000",
      theme: "dark" as const,
      link: { text: "Explore", url: "#explore" }
    },
    {
      title: "Frenchie Style",
      subtitle: "The ultimate city companion.",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=1000",
      theme: "light" as const,
      link: { text: "Learn more", url: "#learn" }
    },
    {
      title: "Pug Life",
      subtitle: "Small dog. Big personality.",
      image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&q=80&w=1000",
      theme: "light" as const,
      link: { text: "Buy", url: "#buy" }
    },
    {
      title: "Border Collie",
      subtitle: "The smartest dog on the planet.",
      image: "https://images.unsplash.com/photo-1503256207526-0df5d4e127ef?auto=format&fit=crop&q=80&w=1000",
      theme: "dark" as const,
      link: { text: "Adopt", url: "#adopt" }
    }
  ];

  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        <Hero 
          title="Golden Retriever"
          subtitle="Lovable. Loyal. Legendary."
          image="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=2000"
          theme="light"
          primaryLink={{ text: "Learn more", url: "#learn" }}
          secondaryLink={{ text: "Adopt", url: "#adopt" }}
        />

        <Hero 
          title="Poodle Intelligence"
          subtitle="Elegant in every way."
          image="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=2000"
          theme="dark"
          primaryLink={{ text: "Learn more", url: "#learn" }}
          secondaryLink={{ text: "Shop", url: "#shop" }}
        />

        <GridSection items={gridItems} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
