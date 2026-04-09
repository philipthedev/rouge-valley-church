class RVNavbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .navbar {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          padding: 1rem 0;
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .nav-logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
          text-decoration: none;
          letter-spacing: -0.5px;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-link {
          color: var(--text-dark);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .nav-link:hover {
          color: var(--primary-color);
        }
        .nav-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--primary-color);
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.98);
            flex-direction: column;
            padding: 1.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          }
          .nav-links.active {
            display: flex;
          }
          .nav-toggle {
            display: block;
          }
        }
      </style>
      <nav class="navbar">
        <div class="container nav-container">
          <a href="index.html" class="nav-logo">Rouge Valley Church</a>
          <button class="nav-toggle" aria-label="Toggle Navigation">☰</button>
          <div class="nav-links">
            <a href="index.html" class="nav-link">Home</a>
            <a href="about.html" class="nav-link">About</a>
            <a href="ministries.html" class="nav-link">Ministries</a>
            <a href="contact.html" class="nav-link">Contact</a>
            <a href="contact.html" class="btn btn-primary" style="padding: 8px 20px;">Plan a Visit</a>
          </div>
        </div>
      </nav>
    `;

    const toggle = this.querySelector('.nav-toggle');
    const links = this.querySelector('.nav-links');
    
    toggle.addEventListener('click', () => {
      links.classList.toggle('active');
      toggle.innerHTML = links.classList.contains('active') ? '✕' : '☰';
    });
  }
}

class RVFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .footer {
          background-color: var(--primary-color);
          color: var(--bg-white);
          padding: 4rem 0 2rem;
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }
        .footer h3 {
          color: var(--accent-color);
          margin-bottom: 1.5rem;
          font-size: 1.25rem;
        }
        .footer p {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 0.5rem;
        }
        .footer-links {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: 0.75rem;
        }
        .footer-links a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: var(--accent-color);
        }
        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }
      </style>
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h3>Rouge Valley Church</h3>
              <p>A community of believers sharing the love of God in Scarborough.</p>
              <p>A member of The Christian and Missionary Alliance in Canada.</p>
            </div>
            <div>
              <h3>Quick Links</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">Our Story</a></li>
                <li><a href="ministries.html">Ministries</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3>Join Us</h3>
              <p><strong>Sunday Service:</strong> 2:00 PM</p>
              <p><strong>Wednesday Prayer:</strong> Online via Zoom</p>
              <p style="margin-top: 1rem;">
                70 Old Kingston Road<br>
                Scarborough, ON M1E 3J5
              </p>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; \${new Date().getFullYear()} Rouge Valley Church. All rights reserved.</p>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('rv-navbar', RVNavbar);
customElements.define('rv-footer', RVFooter);