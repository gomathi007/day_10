// script.js - FIXED

// ── Navigation ──
const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
    document.body.classList.add("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });
});

// ── Swiper - RIGHT TO LEFT horizontal scroll ──
const swiper = new Swiper(".slider-container", {
    direction: "horizontal",        // LEFT-RIGHT sliding
    loop: true,                     // infinite loop
    grabCursor: true,               // grab hand cursor
    spaceBetween: 25,               // gap between slides
    
    // Auto slide right to left
    autoplay: {
        delay: 3000,                // 3 seconds between slides
        disableOnInteraction: false, // keep playing after user interaction
        reverseDirection: false,     // slides go right to left
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});