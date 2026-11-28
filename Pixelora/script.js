
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuToggle.textContent = navLinks.classList.contains("active")
    ? "✕"
    : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// WhatsApp order buttons
const orderButtons = document.querySelectorAll(".order-button");

const whatsappNumber = "201016401723";

orderButtons.forEach(button => {
  button.addEventListener("click", () => {
    const service = button.dataset.service;
    const price = button.dataset.price;

    const message =
      `Hello Pixelora! I want to order: ${service}. Price: ${price} EGP.`;

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  });
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();