// This file is intentionally blank
// Use this file to add JavaScript to your project
function toggleDesc(btn) {
    const card = btn.closest(".card");
    const desc = card.querySelector(".cardDesc");

    desc.classList.toggle("expanded");

    btn.innerText = desc.classList.contains("expanded")
        ? "Show less"
        : "Read more";
}