import './style.css'
import { initAnimations } from './animations.js'

document.querySelector('#app').innerHTML = `
  <!-- Navigation -->
  <nav class="nav">
    <div class="nav-content">
      <a href="#" class="nav-logo">Diamond Sales</a>
      <div class="nav-links">
        <a href="#store">Store</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="#contact" class="nav-cta">Get a Quote</a>
    </div>
  </nav>

  <!-- Hero -->
  <section class="hero">
    <div class="hero-content">
      <h1 class="hero-title">Diamond Sales.</h1>
      <p class="hero-subtitle">Premium wholesale. <span class="highlight">Elevated.</span></p>
      <div class="hero-cta">
        <a href="#products" class="btn btn-primary">Browse Products</a>
        <a href="#about" class="btn btn-secondary">Learn More</a>
      </div>
    </div>
    <div class="scroll-hint">
      <div class="scroll-arrow"></div>
    </div>
  </section>

  <!-- Products Showcase -->
  <section id="products" class="showcase">
    <div class="showcase-header">
      <p class="overline">Our Products</p>
      <h2 class="showcase-title">Quality that speaks.</h2>
    </div>
    
    <div class="product-showcase">
      <div class="product-visual">
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200" alt="Home Products" />
      </div>
      <div class="product-info">
        <h3>Home Essentials.</h3>
        <p>Curated selection of premium home and garden products. <br/>Designed for the modern retailer.</p>
        <a href="#contact" class="link-arrow">Explore Home →</a>
      </div>
    </div>
    
    <div class="product-showcase reverse">
      <div class="product-visual">
        <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200" alt="Baby Products" />
      </div>
      <div class="product-info">
        <h3>Baby & Kids.</h3>
        <p>Trusted products for the little ones. <br/>Safety and quality guaranteed.</p>
        <a href="#contact" class="link-arrow">Explore Baby →</a>
      </div>
    </div>
    
    <div class="product-showcase">
      <div class="product-visual">
        <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200" alt="Sports" />
      </div>
      <div class="product-info">
        <h3>Sports & Outdoors.</h3>
        <p>Active lifestyle products. <br/>Built for performance.</p>
        <a href="#contact" class="link-arrow">Explore Sports →</a>
      </div>
    </div>
  </section>

  <!-- Grid Section -->
  <section class="grid-section">
    <div class="grid-header">
      <h2>More to explore.</h2>
    </div>
    
    <div class="bento-grid">
      <div class="bento-card large">
        <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800" alt="Beauty" />
        <div class="bento-content">
          <h3>Beauty & Care</h3>
          <p>Premium personal care products.</p>
        </div>
      </div>
      
      <div class="bento-card">
        <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" alt="Electronics" />
        <div class="bento-content">
          <h3>Electronics</h3>
          <p>Tech accessories.</p>
        </div>
      </div>
      
      <div class="bento-card">
        <div class="bento-content solid">
          <h3>Health</h3>
          <p>Wellness products.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section id="contact" class="cta-section">
    <div class="cta-content">
      <p class="overline">Partner With Us</p>
      <h2>Ready to elevate <br/>your business?</h2>
      <p>Join hundreds of successful retailers working with Diamond Sales.</p>
      <a href="mailto:info@diamondsales.com" class="btn btn-primary">Get in Touch</a>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-main">
        <p class="footer-logo">Diamond Sales</p>
        <p class="footer-desc">Premium wholesale distribution for modern businesses.</p>
      </div>
      
      <div class="footer-links">
        <div class="footer-col">
          <h4>Explore</h4>
          <a href="#">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>
        
        <div class="footer-col">
          <h4>Contact</h4>
          <a href="mailto:info@diamondsales.com">info@diamondsales.com</a>
          <a href="tel:+441234567890">+44 123 456 7890</a>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; 2026 Diamond Sales. All rights reserved.</p>
    </div>
  </footer>
`

initAnimations()