const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => observer.observe(section));

// Front-end-only review carousel. Replace sample reviews with real customer feedback.
const reviews = [
  {
    name: "Priya Sharma",
    location: "Traveler · India",
    text: "The stay was wonderful and the hosts made us feel at home. The views were breathtaking. We would happily visit again!",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
  },
  {
    name: "Daniel Thomas",
    location: "Traveler · Singapore",
    text: "A beautiful way to experience the region. The local recommendations made our trip easier, richer and much more memorable.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"
  },
  {
    name: "Meera Kapoor",
    location: "Traveler · India",
    text: "Warm hospitality, peaceful surroundings and lovely people. I felt connected to the place rather than just passing through.",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80"
  }
];
let reviewIndex = 0;
const reviewText = document.getElementById("reviewText");
const reviewName = document.getElementById("reviewName");
const reviewLocation = document.getElementById("reviewLocation");
const reviewAvatar = document.getElementById("reviewAvatar");
const reviewCount = document.getElementById("reviewCount");
const dots = [...document.querySelectorAll(".review-dots .dot")];

function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];
  reviewText.textContent = review.text;
  reviewName.textContent = review.name;
  reviewLocation.textContent = review.location;
  reviewAvatar.src = review.avatar;
  reviewCount.textContent = `0${reviewIndex + 1} / 0${reviews.length}`;
  dots.forEach((dot, i) => dot.classList.toggle("active", i === reviewIndex));
}
document.getElementById("prevReview").addEventListener("click", () => showReview(reviewIndex - 1));
document.getElementById("nextReview").addEventListener("click", () => showReview(reviewIndex + 1));
dots.forEach((dot, i) => dot.addEventListener("click", () => showReview(i)));

document.getElementById("year").textContent = new Date().getFullYear();
