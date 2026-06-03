import './App.css';

const App = () => {
  // Placeholder images mapped to the 8 avatars in the design from left to right
  const avatars = [
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80", // Hat
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80", // Glasses
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80", // Backpack
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80", // Smile
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80", // Glasses middle
    "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=200&q=80", // House model
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80", // Top right
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80"  // Far right blue hat
  ];

  return (
    <div className="app-wrapper">
      
      {/* Navigation */}
      <nav className="navbar container">
        <div className="nav-container">
          <div className="logo">Elementum</div>
          
          <div className="nav-links">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Studio</a>
            <a href="#" className="nav-link">Services</a>
            <a href="#" className="nav-link">Contact</a>
            <a href="#" className="nav-link">FAQs</a>
          </div>

          <div className="menu-icon">
            <div className="menu-line"></div>
            <div className="menu-line"></div>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <section className="hero container">
        
        {/* Left Squiggles SVG */}
        <svg className="shape-left" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 C 60 10, 80 50, 40 50 C 0 50, 20 90, 0 100" stroke="#FF7B7B" strokeWidth="4" strokeLinecap="round" />
          <path d="M80 0 C 40 10, 60 60, 20 80 C -10 90, 0 130, -20 150" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        </svg>

        {/* Right Purple Shape */}
        <div className="shape-right"></div>

        <h1 className="hero-title">
          The <span className="highlight-underline">thinkers and</span><br />
          doers were <span className="highlight-pink">changing</span><br />
          the <span className="highlight-mint">status</span> Quo with
        </h1>
        
        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Togeather,
          we belive that progress only hghappens when you refuse to play things safe.
        </p>

        {/* Avatars Cluster */}
        <div className="avatars-container">
          {avatars.map((src, index) => (
            <img 
              key={index} 
              src={src} 
              alt={`Team member ${index + 1}`} 
              className={`avatar avatar-${index + 1}`} 
            />
          ))}
        </div>
      </section>

      {/* Collage Section (Tomorrow should be better) */}
      <section className="collage-section container">
        
        {/* Winding Red Connecting Line */}
        <svg className="connecting-line" viewBox="0 0 1000 800" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 850 150 C 950 150, 1000 300, 800 400 C 600 500, 300 350, 400 650" stroke="#FF7B7B" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Top Row */}
        <div className="collage-row">
          <div className="collage-text">
            <h2 className="collage-title">
              <span className="highlight-underline">Tomorrow</span> should<br />
              be better than <span className="highlight-mint">today</span>
            </h2>
            <p className="collage-desc">
              We are a team of strategists, designers communicators, researchers.
              Togeather, we belive that progress only happens when you refuse
              to play things safe.
            </p>
            <a href="#" className="read-more">Read more <span></span></a>
          </div>
          
          <div className="collage-image-container">
            <div className="shape-square-red"></div>
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80" alt="Meeting" className="collage-img-circle" />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="collage-row reverse">
          <div className="collage-text">
            <h2 className="collage-title">
              <span className="highlight-mint">See</span> how we can<br />
              help you <span className="highlight-underline">progress</span>
            </h2>
            <p className="collage-desc">
              We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.
            </p>
          </div>
          
          <div className="collage-image-container" style={{ justifyContent: 'flex-start' }}>
            <div className="shape-triangle-red"></div>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" alt="Working" className="collage-img-circle" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section container">
        {/* Winding red line overlapping the title */}
        <svg style={{ position: 'absolute', top: 0, right: 0, width: '400px', height: '200px', zIndex: -1 }} viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 400 50 C 300 50, 200 150, 100 150 C 50 150, 80 50, 0 80" stroke="#FF7B7B" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <h2 className="services-title">
          What we <span className="highlight-mint">can</span><br />
          offer you!
        </h2>

        <div className="services-list">
          <div className="service-row">
            <div className="service-left">Office of multiple<br />interest content</div>
            <div className="service-center">Colaborative & partnership</div>
            <div className="service-right"><div className="service-arrow"></div></div>
          </div>
          <div className="service-row">
            <div className="service-left">The hanger US Air force<br />digital experimental</div>
            <div className="service-center">We talk about our weight</div>
            <div className="service-right"><div className="service-arrow"></div></div>
          </div>
          <div className="service-row">
            <div className="service-left">Delta faucet content,<br />social, digital</div>
            <div className="service-center">Piloting digital confidence</div>
            <div className="service-right"><div className="service-arrow"></div></div>
            {/* The circular sticker graphic over the text */}
            <div className="service-sticker">CONFIDENCE<br/>+<br/>DIGITAL</div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section container">
        <h2 className="testimonial-title">
          <span className="highlight-mint">What</span> our customer<br />
          says <span className="highlight-underline">About Us</span>
        </h2>

        <div className="testimonial-container">
          {/* Floating avatars around the box */}
          <img src={avatars[0]} className="avatar t-avatar ta-1" alt="avatar" />
          <img src={avatars[1]} className="avatar t-avatar ta-2" alt="avatar" />
          <img src={avatars[2]} className="avatar t-avatar ta-3" alt="avatar" />
          <img src={avatars[3]} className="avatar t-avatar ta-4" alt="avatar" />
          <img src={avatars[4]} className="avatar t-avatar ta-5" alt="avatar" />
          <img src={avatars[5]} className="avatar t-avatar ta-6" alt="avatar" />
          <img src={avatars[6]} className="avatar t-avatar ta-7" alt="avatar" />
          <img src={avatars[7]} className="avatar t-avatar ta-8" alt="avatar" />

          <div className="testimonial-box">
            <div className="testimonial-quotes">"</div>
            <p className="testimonial-text">
              Elementum delivered the site as they requested. Inthe end, the client found a 66% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable
            </p>
            <div className="testimonial-quotes bottom">"</div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        {/* Red squiggle at top */}
        <svg className="newsletter-squiggle" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0 40 C 30 10, 60 50, 100 30 C 140 10, 160 50, 200 20" stroke="#FF7B7B" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Purple half-circle shape */}
        <div className="newsletter-purple-shape"></div>

        {/* Wave hand emoji */}
        <span className="newsletter-hand">👋</span>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="newsletter-title">
            Subscribe to<br />our newsletter
          </h2>
          <p className="newsletter-desc">To make your stay special and even more memorable</p>
          <button className="newsletter-btn">Subscribe Now</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Studio</a></li>
                <li><a href="#">Service</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Terms & Policies</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
                <li><a href="#">Explore</a></li>
                <li><a href="#">Accessibility</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Follow Us</h4>
              <ul>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">Youtube</a></li>
                <li><a href="#">Twitter</a></li>
              </ul>
            </div>
            <div className="footer-col footer-contact">
              <h4>Terms & Policies</h4>
              <p>
                1498w Pluton sto, STE<br />
                1D Chicago, IL 43867.
              </p>
              <br />
              <p>(123) 456789000</p>
              <p>info@elementum.com</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>©2023 Elementum. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
