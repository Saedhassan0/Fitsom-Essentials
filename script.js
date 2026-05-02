/* ============================================================
   FITSOM — Main JavaScript
   ============================================================ */

const WHATSAPP_NUMBER = "+2520638620172";

/* ---------- WhatsApp Order ---------- */
function order(productName) {
  const name = productName || "a product";
  const msg  = `Hello, I want to order ${name}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

/* ---------- Filter Products ---------- */
function filter(category) {
  const items   = document.querySelectorAll(".card");
  const buttons = document.querySelectorAll(".filter-btn");

  // Update active button
  buttons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === category);
  });

  // Show / hide cards with a small fade
  items.forEach(item => {
    const match = category === "all" || item.classList.contains(category);
    if (match) {
      item.style.display = "";
      item.style.animation = "fadeUp 0.3s ease both";
    } else {
      item.style.display = "none";
    }
  });
}

/* ---------- Hamburger Menu ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger  = document.getElementById("hamburger");
  const mobileNav  = document.getElementById("mobileNav");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });

    // Close on link click
    mobileNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => mobileNav.classList.remove("open"));
    });
  }

  // Highlight active nav link
  const path = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a, .mobile-nav a").forEach(link => {
    if (link.getAttribute("href") === path || (path === "" && link.getAttribute("href") === "index.html")) {
      link.classList.add("active");
    }
  });

  // Set active filter button
  const firstFilterBtn = document.querySelector(".filter-btn[data-filter='all']");
  if (firstFilterBtn) firstFilterBtn.classList.add("active");
});