/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2026 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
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