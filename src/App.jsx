
import { useState } from "react";
import "./App.css";

const menuItems = [
  {
    id: 1,
    name: "Truffle Cream Pasta",
    category: "Main Course",
    price: "$24",
    description: "Handmade pasta with creamy truffle sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
  },
  {
    id: 2,
    name: "Golden Bruschetta",
    category: "Starters",
    price: "$12",
    description: "Toasted bread with fresh tomatoes and herbs.",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=700"
  },
  {
    id: 3,
    name: "Signature Steak",
    category: "Main Course",
    price: "$38",
    description: "Premium grilled steak with seasonal vegetables.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
  },
  {
    id: 4,
    name: "Chocolate Symphony",
    category: "Desserts",
    price: "$14",
    description: "Rich chocolate dessert with a delicate finish.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
  },
  {
    id: 5,
    name: "Garden Burrata",
    category: "Starters",
    price: "$16",
    description: "Fresh burrata with seasonal greens.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
  },
  {
    id: 6,
    name: "Berry Panna Cotta",
    category: "Desserts",
    price: "$13",
    description: "Silky Italian dessert with fresh berries.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700"
  }
];
function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [reservationSent, setReservationSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      {/* Navigation */}
     
<nav className="navbar">
  <a href="#home" className="logo">NOIRÉ<span>.</span></a>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation"
    aria-expanded={menuOpen}
  >
    {menuOpen ? "✕" : "☰"}
  </button>

  <div className={`nav-links ${menuOpen ? "active" : ""}`}>
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
    <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
    <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>

    <a
      href="#contact"
      className="mobile-reserve"
      onClick={() => setMenuOpen(false)}
    >
      Reserve a Table ↗
    </a>
  </div>

  <a href="#contact" className="nav-button">
    Reserve a Table <span>↗</span>
  </a>
</nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">
            <span></span> THE ART OF FINE DINING
          </p>

          <h1>
            Taste the <br />
            <em>extraordinary.</em>
          </h1>

          <p className="hero-description">
            A celebration of culinary artistry, seasonal
            ingredients and unforgettable experiences.
          </p>

          <div className="hero-actions">
            <a href="#menu" className="primary-btn">
              Explore Our Menu <span>↗</span>
            </a>
            <a href="#about" className="text-btn">
              Discover Our Story
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>EST. 2024 — FINE DINING</span>
          <span>SCROLL TO EXPLORE ↓</span>
          <span>35°41' N — 139°41' E</span>
        </div>

        <div className="hero-number">01 / 04</div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85"
            alt="Elegant NOIRÉ restaurant interior"
          />
          <span className="image-caption">
            AN ATMOSPHERE TO REMEMBER
          </span>
        </div>

        <div className="about-content">
          <p className="about-eyebrow">
            <span></span> OUR PHILOSOPHY
          </p>

          <h2>
            More than a meal.
            <br />
            <em>A moment.</em>
          </h2>

          <p className="about-description">
            At NOIRÉ, we believe dining is an art.
            Every ingredient tells a story, every
            plate is thoughtfully crafted, and every
            visit becomes a memory worth keeping.
          </p>

          <p className="about-description">
            Inspired by seasonal ingredients and
            timeless culinary traditions, we bring
            together exceptional flavours and
            meaningful experiences.
          </p>

          <a href="#menu" className="about-link">
            DISCOVER OUR STORY <span>↗</span>
          </a>

          <div className="about-signature">
            <span>NOIRÉ</span>
            <small>THE ART OF FINE DINING</small>
          </div>
        </div>

      </section>

      {/* MENU SECTION */}
      <section className="menu-section" id="menu">

        <div className="menu-heading">
          <p className="menu-eyebrow">
            <span></span> DISCOVER OUR SELECTION
          </p>

          <h2>
            Crafted with <em>passion.</em>
          </h2>

          <p className="menu-intro">
            Thoughtfully prepared dishes, inspired by
            seasonal ingredients and culinary artistry.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="menu-filters">
          {["All", "Starters", "Main Course", "Desserts"].map(
            (category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "filter-btn active" : "filter-btn"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* FOOD CARDS */}
        <div className="menu-grid">
          {menuItems
            .filter(
              (item) =>
                activeCategory === "All" ||
                item.category === activeCategory
            )
            .map((item) => (
              <article className="food-card" key={item.id}>

                <div className="food-image">
                  <img src={item.image} alt={item.name} />

                  <span className="food-category">
                    {item.category}
                  </span>

                  <div className="food-overlay">
                    <span>DISCOVER DISH ↗</span>
                  </div>
                </div>

                <div className="food-info">
                  <div className="food-title-row">
                    <h3>{item.name}</h3>
                    <span className="food-price">
                      {item.price}
                    </span>
                  </div>

                  <p>{item.description}</p>
                </div>

              </article>
            ))}
        </div>

        <div className="menu-footer">
          <span>AN EXPERIENCE IN EVERY BITE</span>
          <span>NOIRÉ — SIGNATURE COLLECTION</span>
        </div>

      </section>

      {/* GALLERY SECTION */}
      <section className="gallery-section" id="gallery">

        <div className="gallery-header">
          <div>
            <p className="gallery-eyebrow">
              <span></span> A VISUAL JOURNEY
            </p>

            <h2>
              Moments worth <em>savouring.</em>
            </h2>
          </div>

          <p className="gallery-intro">
            Every detail, every flavour, every moment
            tells a story of its own.
          </p>
        </div>

        <div className="gallery-grid">

          <div className="gallery-item gallery-large">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85"
              alt="Elegant fine dining experience"
            />
            <div className="gallery-caption">
              <span>01 — THE EXPERIENCE</span>
              <h3>Dining in elegance</h3>
            </div>
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
              alt="Freshly prepared gourmet food"
            />
            <div className="gallery-caption">
              <span>02 — FRESH INGREDIENTS</span>
              <h3>Nature on a plate</h3>
            </div>
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85"
              alt="Beautiful restaurant interior"
            />
            <div className="gallery-caption">
              <span>03 — OUR SPACE</span>
              <h3>Where moments happen</h3>
            </div>
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85"
              alt="Artistic dessert presentation"
            />
            <div className="gallery-caption">
              <span>04 — SWEET CREATIONS</span>
              <h3>A beautiful finish</h3>
            </div>
          </div>

          <div className="gallery-item gallery-large">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85"
              alt="Premium restaurant dining atmosphere"
            />
            <div className="gallery-caption">
              <span>05 — THE ART OF DINING</span>
              <h3>Made to be remembered</h3>
            </div>
          </div>

<div className="gallery-item">
  <img
    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85"
    alt="Chef preparing a fine dining dish"
  />
  <div className="gallery-caption">
    <span>06 — BEHIND THE SCENES</span>
    <h3>Crafted with passion</h3>
  </div>
</div>


        </div>

        <div className="gallery-bottom">
          <span>NOIRÉ — THE ART OF FINE DINING</span>
          <span>CAPTURED MOMENTS · 2026</span>
        </div>

      </section>

{/* Reservation Section */}
<section className="reservation" id="contact">
  <div className="reservation-content">
    <p className="section-label">YOUR EXPERIENCE AWAITS</p>
    <h2>Reserve Your <span>Table</span></h2>
    <p className="reservation-text">
      Join us for an unforgettable dining experience.
      Book your table and let us take care of the rest.
    </p>

    <form
  className="reservation-form"
  onSubmit={(e) => {
    e.preventDefault();
    setReservationSent(true);
  }}
>
      <div className="form-group">
        <label>Your Name</label>
        <input type="text" placeholder="Enter your name" required />
      </div>

      <div className="form-group">
        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" required />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Date</label>
          <input type="date" required />
        </div>

        <div className="form-group">
          <label>Guests</label>
          <select required defaultValue="">
            <option value="" disabled>Select guests</option>
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3 Guests</option>
            <option>4 Guests</option>
            <option>5+ Guests</option>
          </select>
        </div>
      </div>

      <button type="submit" className="reserve-btn">
        Request Reservation
      </button>
    </form>
    {reservationSent && (
  <p className="reservation-success">
    Thank you! Your reservation request has been received.
  </p>
)}
  </div>
</section>

{/* FOOTER SECTION */}
<footer className="footer">
  <div className="footer-content">

    <div className="footer-brand">
      <a href="#home" className="footer-logo">
        NOIRÉ<span>.</span>
      </a>
      <p>
        An unforgettable dining experience,
        crafted with passion and elegance.
      </p>
    </div>

    <div className="footer-links">
      <h3>Explore</h3>
      <a href="#home">Home</a>
      <a href="#about">Our Story</a>
      <a href="#menu">Our Menu</a>
      <a href="#gallery">Gallery</a>
    </div>

    <div className="footer-links">
      <h3>Visit Us</h3>
      <p>Monday - Sunday</p>
      <p>12:00 PM - 11:00 PM</p>
      <a href="#contact">Reserve a Table</a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 NOIRÉ. All Rights Reserved.</p>
    <p>Crafted with elegance.</p>
  </div>
</footer>
<a href="#home" className="back-to-top" aria-label="Back to top">
  ↑
</a>

    </main>
  );
}

export default App;
