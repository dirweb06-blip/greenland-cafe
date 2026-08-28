import { useState } from "react";
import "./App.css";

type MenuItem = {
  name: string;
  description: string;
  image: string;
};

const foods: MenuItem[] = [
  {
    name: "Chicken Shawarma",
    description: "Tender seasoned chicken wrapped with fresh vegetables and sauce.",
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Crispy Chicken Nuggets",
    description: "Golden crispy chicken nuggets served fresh and delicious.",
    image:
      "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Classic Burger",
    description: "Juicy beef patty with fresh vegetables, cheese and special sauce.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Crispy Fried Chicken",
    description: "Crunchy golden chicken with tender and flavorful meat.",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Chicken Sandwich",
    description: "Grilled chicken, vegetables and creamy sauce in fresh bread.",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Loaded French Fries",
    description: "Crispy golden fries prepared for the perfect café snack.",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Fresh Pizza",
    description: "Freshly baked pizza topped with delicious ingredients.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Creamy Pasta",
    description: "Rich creamy pasta prepared with fresh ingredients.",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Grilled Chicken",
    description: "Tender grilled chicken served with fresh sides.",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Fresh Garden Salad",
    description: "Crisp vegetables and fresh greens for a light meal.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Club Sandwich",
    description: "A delicious layered sandwich packed with fresh ingredients.",
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Chocolate Cake",
    description: "Soft and rich chocolate cake for a sweet finish.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Cheesecake",
    description: "Creamy cheesecake with a smooth and delicious texture.",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Fresh Fruit Bowl",
    description: "A refreshing selection of fresh seasonal fruits.",
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=85",
  },
];

const drinks: MenuItem[] = [
  {
    name: "Fresh Mojito",
    description: "Refreshing mint, lime and sparkling flavors served chilled.",
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Cappuccino",
    description: "Smooth espresso topped with rich steamed milk foam.",
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Fresh Coffee",
    description: "Aromatic freshly brewed coffee with a rich café flavor.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Caffè Latte",
    description: "Smooth espresso combined with silky steamed milk.",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Espresso",
    description: "Rich and bold espresso prepared fresh.",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Macchiato",
    description: "Bold espresso balanced with a touch of creamy milk.",
    image:
      "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Fresh Orange Juice",
    description: "Naturally refreshing orange juice made with fresh fruit.",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Fruit Smoothie",
    description: "Creamy blended fruit smoothie packed with refreshing flavor.",
    image:
      "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Strawberry Milkshake",
    description: "Creamy chilled milkshake with delicious strawberry flavor.",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Iced Tea",
    description: "Refreshing chilled tea served with ice.",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Lemonade",
    description: "Freshly prepared lemonade with a bright citrus taste.",
    image:
      "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Cold Soft Drink",
    description: "Refreshing chilled soft drinks served cold.",
    image:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Hot Tea",
    description: "Comforting freshly brewed tea served warm.",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Iced Coffee",
    description: "Chilled coffee with a smooth and refreshing finish.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",
  },
];

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="menu-card">
      <div className="menu-image">
        <img src={item.image} alt={item.name} loading="lazy" />
        <span className="leaf-badge">🍃</span>
      </div>

      <div className="menu-content">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-leaf">🍃</span>
          <span>
            Greenland
            <small>Cafe</small>
          </span>
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#foods" onClick={closeMenu}>Foods</a>
          <a href="#drinks" onClick={closeMenu}>Drinks</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a className="nav-call" href="tel:0906747774">
          Call Us
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay" />

          <div className="hero-content">
            <div className="hero-label">
              <span>🍃</span> Welcome to Greenland Cafe
            </div>

            <h1>
              Fresh Flavors.
              <br />
              <em>Good Moments.</em>
            </h1>

            <p>
              Enjoy delicious food, refreshing drinks and a warm café
              atmosphere at Greenland Cafe in Lege Tafo.
            </p>

            <div className="hero-buttons">
              <a href="#foods" className="btn btn-primary">
                Explore Menu <span>↓</span>
              </a>

              <a href="tel:0906747774" className="btn btn-outline">
                📞 Call 0906747774
              </a>
            </div>

            <div className="hero-rating">
              <div className="stars">★★★★★</div>
              <strong>4.5/5</strong>
              <span>· 4 reviews</span>
            </div>
          </div>

          <div className="scroll-indicator">
            <span>Scroll to explore</span>
            <div />
          </div>
        </section>

        <section className="welcome-section">
          <div className="section-heading">
            <span className="eyebrow">THE GREENLAND EXPERIENCE</span>
            <h2>Something delicious<br />for everyone.</h2>
            <p>
              From freshly prepared meals to beautifully crafted drinks,
              Greenland Cafe brings together great taste and a relaxing
              atmosphere.
            </p>
          </div>

          <div className="experience-grid">
            <div className="experience-card">
              <span>🍽️</span>
              <h3>Fresh Food</h3>
              <p>Delicious meals prepared to make every visit special.</p>
            </div>

            <div className="experience-card featured">
              <span>☕</span>
              <h3>Great Coffee</h3>
              <p>Enjoy cappuccino, latte, espresso and more.</p>
            </div>

            <div className="experience-card">
              <span>🍹</span>
              <h3>Fresh Drinks</h3>
              <p>Refreshing mojitos, juices, smoothies and milkshakes.</p>
            </div>
          </div>
        </section>

        <section className="menu-section" id="foods">
          <div className="menu-heading">
            <div>
              <span className="eyebrow">OUR MENU</span>
              <h2>Foods</h2>
            </div>
            <p>
              Delicious choices prepared for breakfast, lunch, dinner or
              simply whenever you're hungry.
            </p>
          </div>

          <div className="menu-grid">
            {foods.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
        </section>

        <section className="drink-banner">
          <div className="drink-banner-content">
            <span className="eyebrow">REFRESH YOUR DAY</span>
            <h2>Freshly crafted<br /><em>Drinks.</em></h2>
            <p>
              From your morning cappuccino to an afternoon mojito,
              there's something refreshing waiting for you.
            </p>
            <a href="#drinks" className="btn btn-light">
              Discover Drinks →
            </a>
          </div>
        </section>

        <section className="menu-section drinks-section" id="drinks">
          <div className="menu-heading">
            <div>
              <span className="eyebrow">SIP & ENJOY</span>
              <h2>Drinks</h2>
            </div>
            <p>
              Smooth coffee, refreshing juices, chilled drinks and more.
            </p>
          </div>

          <div className="menu-grid">
            {drinks.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85"
              alt="Greenland Cafe atmosphere"
            />
          </div>

          <div className="about-content">
            <span className="eyebrow">ABOUT GREENLAND CAFE</span>
            <h2>A place to eat.<br /><em>A place to relax.</em></h2>
            <p>
              Greenland Cafe is a welcoming place where delicious food,
              quality drinks and a comfortable café atmosphere come together.
            </p>

            <div className="about-details">
              <div>
                <span>⭐</span>
                <div>
                  <strong>4.5 / 5</strong>
                  <small>Customer rating</small>
                </div>
              </div>

              <div>
                <span>📍</span>
                <div>
                  <strong>Lege Tafo</strong>
                  <small>Our location</small>
                </div>
              </div>
            </div>

            <a href="tel:0906747774" className="text-link">
              Contact Greenland Cafe →
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-card">
            <div>
              <span className="eyebrow">COME VISIT US</span>
              <h2>Let's make your<br /><em>day delicious.</em></h2>
              <p>
                Visit Greenland Cafe in Lege Tafo and enjoy your favorite
                food and drinks.
              </p>
            </div>

            <div className="contact-info">
              <a href="tel:0906747774" className="contact-item">
                <span>📞</span>
                <div>
                  <small>PHONE</small>
                  <strong>0906747774</strong>
                </div>
              </a>

              <div className="contact-item">
                <span>📍</span>
                <div>
                  <small>LOCATION</small>
                  <strong>Lege Tafo</strong>
                </div>
              </div>

              <a
                href="https://instagram.com/greenland_cafe"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span>📸</span>
                <div>
                  <small>INSTAGRAM</small>
                  <strong>@greenland_cafe</strong>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-leaf">🍃</span>
              <span>
                Greenland
                <small>Cafe</small>
              </span>
            </a>
            <p>
              Fresh flavors, good moments and a warm café experience.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#foods">Foods</a>
            <a href="#drinks">Drinks</a>
            <a href="#about">About</a>
          </div>

          <div className="footer-links">
            <h4>Contact</h4>
            <a href="tel:0906747774">0906747774</a>
            <span>Lege Tafo</span>
            <a
              href="https://instagram.com/greenland_cafe"
              target="_blank"
              rel="noopener noreferrer"
            >
              @greenland_cafe
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Greenland Cafe. All rights reserved.</span>
          <span>Made with 🍃</span>
        </div>
      </footer>
    </div>
  );
}

export default App;