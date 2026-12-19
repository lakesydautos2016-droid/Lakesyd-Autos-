const phone = "2348106051718";
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
const cards = [...document.querySelectorAll(".car-card")];
let selectedMake = "All";
function applyFilters() {
  const condition = document.getElementById("conditionFilter").value;
  cards.forEach(card => {
    const makeOk = selectedMake === "All" || card.dataset.make === selectedMake;
    const conditionOk = !condition || card.dataset.condition === condition;
    card.hidden = !(makeOk && conditionOk);
  });
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  selectedMake = button.dataset.filter;
  document.getElementById("makeFilter").value = selectedMake === "All" ? "" : selectedMake;
  applyFilters();
}));
document.getElementById("searchBtn").addEventListener("click", () => {
  selectedMake = document.getElementById("makeFilter").value || "All";
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === selectedMake));
  applyFilters();
  document.getElementById("inventory").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll(".ask-link").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  const car = link.dataset.car;
  const message = `Hello Lakesyd Autos, I am interested in the ${car}. Please confirm if you have one available and share the year, mileage, condition, documents and asking price.`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}));
document.getElementById("swapForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Lakesyd Autos, I would like to make a car swap enquiry.",
    `Name: ${data.get("name")}`,
    `My phone: ${data.get("phone")}`,
    `Car I own: ${data.get("owned")}`,
    `Condition: ${data.get("condition")}`,
    `Preferred car: ${data.get("wanted")}`,
    `Additional details: ${data.get("details") || "Not provided"}`
  ].join("\n");
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
document.getElementById("year").textContent = new Date().getFullYear();
