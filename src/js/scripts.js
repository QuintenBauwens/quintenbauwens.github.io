// This file is intentionally blank
// Use this file to add JavaScript to your project
function toggleDesc() {
    const el = document.getElementById("cardDesc");
    const btn = event.target;

    el.classList.toggle("expanded");

    btn.innerText = el.classList.contains("expanded")
        ? "Show less"
        : "Read more";
}