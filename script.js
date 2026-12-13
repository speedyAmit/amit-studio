
/* ==========================
   AMIT STUDIO - JAVASCRIPT
========================== */

// CUSTOM CURSOR

const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

if (window.matchMedia("(pointer: fine)").matches) {

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });

  function animateCursor() {
    followerX += (mouseX - followerX) * 0.13;
    followerY += (mouseY - followerY) * 0.13;

    follower.style.left = followerX + "px";
    follower.style.top = followerY + "px";

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

// HOVER EFFECT

const interactiveElements = document.querySelectorAll(
  "a, button, .design-card"
);

interactiveElements.forEach((element) => {

  element.addEventListener("mouseenter", () => {
    follower.style.width = "58px";
    follower.style.height = "58px";
  });

  element.addEventListener("mouseleave", () => {
    follower.style.width = "38px";
    follower.style.height = "38px";
  });

});

// CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter");
const designCards = document.querySelectorAll(".design-card");

filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    // Active button
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    // Filter cards
    designCards.forEach((card) => {

      const cardCategory = card.dataset.category;

      if (
        selectedCategory === "all" ||
        selectedCategory === cardCategory
      ) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }

    });

  });

});

// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }

    });

  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(
  ".design-card, .section-heading, .about"
).forEach((element) => {

  element.style.opacity = "0";
  element.style.transform = "translateY(25px)";
  element.style.transition = "opacity .7s ease, transform .7s ease";

  observer.observe(element);

});

// CONSOLE MESSAGE

console.log(
  "%c AMIT STUDIO ",
  "background:#9333ea;color:white;padding:12px;font-size:18px;font-weight:bold;"
);

console.log("Welcome to Amit Studio!");
