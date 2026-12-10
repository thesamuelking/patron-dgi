const contactForm = document.querySelector("#contact-form");
const formNotice = document.querySelector("#form-notice");

if (contactForm && formNotice) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNotice.textContent = "Thanks for your enquiry. This demo form is not connected yet; please use the sample email address to get in touch.";
    formNotice.classList.add("is-success");
  });
}

const leadershipCarousel = document.querySelector("[data-leadership-carousel]");

if (leadershipCarousel) {
  const viewport = leadershipCarousel.querySelector("[data-leadership-viewport]");
  const track = leadershipCarousel.querySelector("[data-leadership-track]");
  const cards = Array.from(track.querySelectorAll("[data-profile-index]"));
  const pagination = Array.from(leadershipCarousel.querySelectorAll("[data-leadership-goto]"));
  let activeIndex = 2;

  const renderCarousel = (smoothScroll) => {
    const firstIndex = (activeIndex - 2 + cards.length) % cards.length;
    const orderedCards = cards.map((_, index) => cards[(firstIndex + index) % cards.length]);

    orderedCards.forEach((card) => {
      card.classList.toggle("is-active", Number(card.dataset.profileIndex) === activeIndex);
      track.appendChild(card);
    });
    pagination.forEach((button, index) => {
      if (index === activeIndex) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });

    if (window.matchMedia("(max-width: 900px)").matches) {
      const activeCard = cards[activeIndex];
      const viewportLeft = viewport.getBoundingClientRect().left;
      const cardLeft = activeCard.getBoundingClientRect().left;
      const left = viewport.scrollLeft + cardLeft - viewportLeft - (viewport.clientWidth - activeCard.clientWidth) / 2;
      viewport.scrollTo({ left, behavior: smoothScroll ? "smooth" : "auto" });
    } else {
      viewport.scrollTo({ left: 0, behavior: "auto" });
    }
  };

  leadershipCarousel.querySelector("[data-leadership-prev]").addEventListener("click", () => {
    activeIndex = (activeIndex - 1 + cards.length) % cards.length;
    renderCarousel(true);
  });
  leadershipCarousel.querySelector("[data-leadership-next]").addEventListener("click", () => {
    activeIndex = (activeIndex + 1) % cards.length;
    renderCarousel(true);
  });
  pagination.forEach((button) => {
    button.addEventListener("click", () => {
      activeIndex = Number(button.dataset.leadershipGoto);
      renderCarousel(true);
    });
  });
  window.addEventListener("resize", () => renderCarousel(false));
  renderCarousel(false);
}