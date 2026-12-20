
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero">

          <div className="hero-container">

            <div className="hero-content">

              <span className="hero-tag">
                QUALITY • STYLE • COMFORT
              </span>

              <h1>
                Elegant Solutions
                <br />
                For Your <span>Home</span>
              </h1>

              <p>
                Transform your home with premium mosquito
                net solutions and aluminium works.
                Quality craftsmanship for modern living.
              </p>

              <div className="hero-buttons">

                <a href="#services" className="primary-btn">
                  Explore Services
                </a>

                <a href="#contact" className="secondary-btn">
                  Contact Us
                </a>

              </div>

              <div className="hero-note">
                <span>✦</span>
                Custom Designs • Quality Work • Professional Service
              </div>

            </div>

            <div className="hero-image">

              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
                alt="Modern elegant house"
              />

              <div className="image-label">
                <span>QUALITY WORK</span>
                <h3>Elegant Living</h3>
              </div>

            </div>

          </div>

        </section>

        {/* OTHER SECTIONS */}
        
        <section id="about" className="about-section">

          <div className="about-container">

            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
                alt="Modern residential interior"
              />
              <div className="about-image-label">
                Quality & Craftsmanship
              </div>
            </div>

            <div className="about-content">

              <span className="section-tag">ABOUT OUR BUSINESS</span>

              <h2>
                Creating Comfortable
                <span> & Elegant Homes</span>
              </h2>

              <p>
                Welcome to Balu Mosquito Net & Aluminium Works.
                We provide mosquito net solutions and aluminium
                works designed to improve the comfort and style
                of your home.
              </p>

              <p>
                From window and door mosquito screens to aluminium
                windows, doors and custom fabrication, we aim to
                deliver practical solutions for every space.
              </p>

              <a href="#services" className="about-btn">
                Discover Our Services →
              </a>

            </div>

          </div>

        </section>

        {/* WHY CHOOSE US */}

        <section className="why-section">

          <div className="why-container">

            <div className="why-heading">
              <span className="section-tag">WHY CHOOSE US</span>

              <h2>
                What Makes Us <span>Different?</span>
              </h2>

              <p>
                We focus on quality, practical solutions
                and customer satisfaction.
              </p>
            </div>

            <div className="why-grid">

              <div className="why-card">
                <div className="why-icon">✦</div>
                <h3>Quality Work</h3>
                <p>
                  Focus on quality materials and careful
                  workmanship.
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon">⌂</div>
                <h3>Custom Solutions</h3>
                <p>
                  Solutions designed to suit different
                  home spaces and requirements.
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon">✓</div>
                <h3>Professional Service</h3>
                <p>
                  Dedicated attention to customer
                  requirements and service.
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon">◇</div>
                <h3>Multiple Services</h3>
                <p>
                  Mosquito net and aluminium works
                  available in one place.
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* CUSTOMER TRUST SECTION */}

        <section className="trust-section">
          <div className="trust-container">

            <div className="trust-heading">
              <span>WHY CUSTOMERS CAN TRUST US</span>
              <h2>Service You Can Count On</h2>
              <p>
                We focus on quality work, clear communication,
                and customer satisfaction.
              </p>
            </div>

            <div className="trust-grid">

              <div className="trust-card">
                <div className="trust-icon">✦</div>
                <h3>Quality Workmanship</h3>
                <p>
                  We focus on neat finishing and quality workmanship
                  for every project.
                </p>
              </div>

              <div className="trust-card">
                <div className="trust-icon">⌂</div>
                <h3>Free Measurement</h3>
                <p>
                  Free site visit and measurement after service
                  confirmation in our service areas.
                </p>
              </div>

              <div className="trust-card">
                <div className="trust-icon">☎</div>
                <h3>Direct Communication</h3>
                <p>
                  Contact us directly to discuss your requirements
                  and service details.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICE AREA & FREE MEASUREMENT */}

        <section className="local-service-section">

          <div className="local-service-container">

            <div className="local-service-heading">
              <span className="section-tag">LOCAL SERVICE • PERSONAL CARE</span>

              <h2>
                Serving <span>Karaikudi</span> & Nearby Areas
              </h2>

              <p>
                Based in Karaikudi, we provide mosquito net
                and aluminium work services in Karaikudi
                and surrounding areas only.
              </p>
            </div>

            <div className="local-service-grid">

              <div className="local-service-card">
                <div className="local-icon">⌖</div>
                <h3>Local Service</h3>
                <p>
                  Our services are available in Karaikudi
                  and nearby surrounding areas.
                </p>
                <span className="service-highlight">
                  Karaikudi Based
                </span>
              </div>

              <div className="local-service-card featured-local-card">
                <div className="local-icon">📏</div>
                <h3>Free Measurement Visit</h3>
                <p>
                  Once your service is confirmed, we will visit
                  your home or building in Karaikudi and nearby
                  areas for a free site visit and free window
                  and door measurements.
                </p>
                <span className="service-highlight">
                  FREE MEASUREMENT
                </span>
              </div>

              <div className="local-service-card">
                <div className="local-icon">🤝</div>
                <h3>Personal Attention</h3>
                <p>
                  Discuss your requirements directly with
                  the person handling your work for clear
                  communication and personal attention.
                </p>
                <span className="service-highlight">
                  Direct Communication
                </span>
              </div>

            </div>

            <div className="measurement-cta">
              <h3>Need a Window or Door Measurement?</h3>           
              <p>
                Confirm your service with us and get a free
                site visit and window & door measurement
                at your location.
              </p>
              <a href="#contact" className="measurement-btn">
                Contact Us →
              </a>
            </div>

          </div>

        </section>


        <section id="services" className="services-section">

          <div className="services-container">

            <div className="services-heading">
              <span className="section-tag">WHAT WE OFFER</span>

              <h2>
                Our <span>Services</span>
              </h2>

              <p>
                Explore our range of mosquito net and aluminium
                solutions for your home and workspace.
              </p>
            </div>

            {/* MOSQUITO NET WORKS */}

            <div className="service-category">

              <h3 className="category-title">
                Mosquito Net Works
              </h3>

              <div className="services-grid">

                <div className="service-card">
                  <img
                    src="https://www.solerza.nl/cdn/shop/files/Dubbele_raamhor_sfeer_shot.webp?v=1770940133&width=1946"
                    alt="Pleated mosquito net"
                  />
                  <div className="service-info">
                    <h4>Pleated Mosquito Nets</h4>
                    <p>Space-saving pleated mesh solutions for modern homes.</p>
                  </div>
                </div>

                <div className="service-card">
                  <img
                    src="https://www.langu-remontas.lt/_next/image?dpl=dpl_56sVAnVhokNhMjgi2z66Kf1jh9Hg&q=75&url=%2Fimages%2Faccessories%2Ftinkleliai-nuo-uodu-durims.webp&w=1920"
                    alt="Window mosquito mesh"
                  />
                  <div className="service-info">
                    <h4>Window Mesh</h4>
                    <p>Mosquito screen solutions for residential windows.</p>
                  </div>
                </div>

                <div className="service-card">
                  <img
                    src="https://www.insetto.eu/thumbnail/2f/73/6c/1730196834/insektenschutz_fliegengitterplissee_slimline22_8_1080x1080_1920x1920.jpg?ts=1730196835"
                    alt="Door mosquito mesh"
                  />
                  <div className="service-info">
                    <h4>Door Mesh</h4>
                    <p>Convenient mesh solutions for door openings.</p>
                  </div>
                </div>

              </div>

            </div>

            {/* ALUMINIUM WORKS */}

            <div className="service-category">

              <h3 className="category-title">
                Aluminium Works
              </h3>

              <div className="services-grid">

                <div className="service-card">
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800"
                    alt="Aluminium windows"
                  />
                  <div className="service-info">
                    <h4>Aluminium Windows</h4>
                    <p>Modern aluminium window solutions for homes.</p>
                  </div>
                </div>

                <div className="service-card">
                  <img
                    src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800"
                    alt="Aluminium doors"
                  />
                  <div className="service-info">
                    <h4>Aluminium Doors</h4>
                    <p>Stylish and practical aluminium door designs.</p>
                  </div>
                </div>

                <div className="service-card">
                  <img
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
                    alt="Aluminium partitions"
                  />
                  <div className="service-info">
                    <h4>Aluminium Partitions</h4>
                    <p>Space-dividing solutions for homes and offices.</p>
                  </div>
                </div>

                <div className="service-card">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
                    alt="Kitchen cabinets"
                  />
                  <div className="service-info">
                    <h4>Kitchen Cabinets</h4>
                    <p>Modern storage and kitchen cabinet solutions.</p>
                  </div>
                </div>

                <div className="service-card">
                  <img
                    src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800"
                    alt="Aluminium fabrication"
                  />
                  <div className="service-info">
                    <h4>Aluminium Fabrication</h4>
                    <p>Custom aluminium fabrication for different requirements.</p>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </section>


      

        
        {/* CONTACT SECTION */}

        <section id="contact" className="contact-section">


          <div className="contact-heading">
            <span className="section-tag">GET IN TOUCH</span>

            <h2>
              Let's Discuss Your <span>Requirements</span>
            </h2>

            <p>
              Looking for mosquito net or aluminium works?
              Contact us directly for service details and enquiries.
            </p>
          </div>


          <div className="contact-container">

            <div className="contact-card">

              <div className="contact-icon">✆</div>

              <h3>Call Us</h3>

              <p>Speak with us directly for your requirements.</p>

              <span className="contact-number">
                +91 95852 48316
              </span>

              <a
                href="tel:+919585248316"
                className="contact-call-btn"
              >
                Call Now →
              </a>

            </div>

            <div className="contact-card whatsapp-card">

              <div className="contact-icon">✆</div>

              <h3>WhatsApp Us</h3>

              <p>Send us a message and discuss your requirements.</p>

              <span className="contact-number">
                +91 95852 48316
              </span>

              <a
                href="https://wa.me/919585248316?text=Hello%2C%20I%20am%20interested%20in%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="contact-whatsapp-btn"
              >
                Chat on WhatsApp →
              </a>

            </div>

            <div className="contact-bottom">
              <p>Quality Work. Elegant Living.</p>
              <span>BALU MOSQUITO NET & ALUMINIUM WORKS</span>
            </div>

          </div>

        </section>


      {/* GOOGLE MAP SECTION */}

      <section className="map-section">
        <div className="map-container">

          <div className="map-heading">
            <span className="section-tag">OUR SERVICE LOCATION</span>
            <h2>Serving Karaikudi <span>& Nearby Areas</span></h2>
            <p>
              We provide mosquito net and aluminium works
              services in Karaikudi and surrounding areas.
            </p>
          </div>

          <div className="map-content">
            <iframe
              title="Karaikudi New Bus Stand Map"
              src="https://www.google.com/maps?q=Karaikudi+New+Bus+Stand&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>

          <div className="map-location">
            <h3>📍 Karaikudi New Bus Stand</h3>
            <p>Serving Karaikudi & Nearby Areas</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Karaikudi+New+Bus+Stand"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps →
            </a>
          </div>

        </div>
      </section>


      </main>

        {/* FOOTER */}

        <footer className="footer">

          <div className="footer-container">

            {/* BRAND */}

            <div className="footer-brand">

              <a href="#home" className="footer-logo">
                BALU
              </a>

              <span className="footer-subtitle">
                MOSQUITO NET & ALUMINIUM WORKS
              </span>

              <p>
                Quality solutions for modern homes.
                Bringing comfort, style and practical
                designs to your living spaces.
              </p>

              <h4>Quality Work. Elegant Living.</h4>

            </div>

            {/* QUICK LINKS */}

            <div className="footer-column">

              <h3>Quick Links</h3>

              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#services">Our Services</a>
              <a href="#contact">Contact Us</a>

            </div>

            {/* SERVICES */}

            <div className="footer-column">

              <h3>Our Services</h3>

              <a href="#services">Pleated Mosquito Nets</a>
              <a href="#services">Window & Door Mesh</a>
              <a href="#services">Aluminium Windows</a>
              <a href="#services">Aluminium Doors</a>
              <a href="#services">Aluminium Fabrication</a>

            </div>

            {/* CONTACT */}

            <div className="footer-column">

              <h3>Contact Us</h3>

              <p>Mobile: +91 95852 48316</p>
              <p>WhatsApp: +91 95852 48316</p>

              <a href="#contact" className="footer-contact-btn">
                Get In Touch →
              </a>

            </div>

          </div>

          {/* COPYRIGHT */}

          <div className="footer-bottom">

            <p>
              © {new Date().getFullYear()} BALU Mosquito Net & Aluminium Works.
              All Rights Reserved.
            </p>

            <span>Designed with Care.</span>

          </div>

        </footer>




    </>
  );
}

export default App;
