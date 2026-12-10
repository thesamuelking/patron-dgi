(() => {
  const pages = [
    { label: "Home", href: "index.html" },
    { label: "About Us", href: "about.html" },
    { label: "What We Do", href: "services.html" },
    { label: "Projects", href: "projects.html" },
    { label: "Contact Us", href: "contact.html" }
  ];
  const path = window.location.pathname;
  const currentPage = path.substring(path.lastIndexOf("/") + 1) || "index.html";
  const pageLinks = pages.map(({ label, href }) => {
    const current = currentPage === href;
    return `<a class="nav-link" href="${href}"${current ? ' aria-current="page"' : ""}>${label}</a>`;
  }).join("");

  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <div class="nav-shell">
          <a class="brand" href="index.html" aria-label="PATRON DGI home">
            <span class="brand-monogram" aria-hidden="true">PD</span>
            <span class="brand-copy"><span class="brand-name">PATRON DGI</span><span class="brand-caption">Investment · Ghana · West Africa</span></span>
          </a>
          <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
            ${pageLinks}
            <a class="nav-contact" href="contact.html">Let’s talk <span aria-hidden="true">↗</span></a>
          </nav>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="primary-navigation" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>`;

    const toggle = header.querySelector(".menu-toggle");
    const nav = header.querySelector(".primary-nav");
    const setMenuOpen = (isOpen) => {
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
    };

    toggle.addEventListener("click", () => {
      setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenuOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 850) setMenuOpen(false);
    });
  }

  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-main">
          <div class="footer-brand-block">
            <a class="brand footer-brand" href="index.html" aria-label="PATRON DGI home">
              <span class="brand-monogram" aria-hidden="true">PD</span>
              <span class="brand-copy"><span class="brand-name">PATRON DGI</span><span class="brand-caption">Investment · Ghana · West Africa</span></span>
            </a>
            <p class="footer-intro">Your one-stop partner connecting European expertise and investment with opportunities in Ghana and West Africa.</p>
          </div>
          <div class="footer-column">
            <h2>Explore</h2>
            <nav class="footer-links" aria-label="Footer navigation">
              ${pages.map(({ label, href }) => `<a href="${href}">${label}</a>`).join("")}
            </nav>
          </div>
          <div class="footer-column">
            <h2>Contact</h2>
            <div class="footer-contact">
              <span>Accra, Ghana</span>
            <a href="mailto:hello@patrondgi.com">hello@patrondgi.com</a>
              <a href="tel:+233200000000">+233 20 000 0000</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} PATRON DGI. All rights reserved.</p>
          <a href="contact.html">Let’s build lasting partnerships <span aria-hidden="true">↗</span></a>
        </div>
      </footer>`;
  }
})();