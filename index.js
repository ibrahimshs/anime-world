// ==========================
// Banner Slider
// ==========================

const banner = document.querySelector(".banner img");

const banners = [
    "images/banner.jpg",
    "images/banner2.jpg",
    "images/banner3.jpg"
];

let currentBanner = 0;

if (banner) {
    setInterval(() => {
        currentBanner++;

        if (currentBanner >= banners.length) {
            currentBanner = 0;
        }

        banner.style.opacity = "0";

        setTimeout(() => {
            banner.src = banners[currentBanner];
            banner.style.opacity = "1";
        }, 400);

    }, 5000);
}

// ==========================
// Cards Click Effect
// ==========================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        card.style.transform = "scale(.95)";

        setTimeout(() => {
            card.style.transform = "scale(1)";
        }, 150);

        // الانتقال لصفحة المشاهدة
        // window.location.href = "watch.html";

    });

});

// ==========================
// Bottom Navigation
// ==========================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

    });

});

// ==========================
// Genre Buttons
// ==========================

const genres = document.querySelectorAll(".genres button");

genres.forEach(button => {

    button.addEventListener("click", () => {

        genres.forEach(btn => btn.style.background = "#151c33");

        button.style.background = "#00d4ff";
        button.style.color = "#000";

    });

});

// ==========================
// Watch Button
// ==========================

const watchButton = document.querySelector(".watch");

if (watchButton) {

    watchButton.addEventListener("click", () => {

        // الانتقال لصفحة المشاهدة
        // window.location.href = "watch.html";

        alert("سيتم فتح صفحة المشاهدة");

    });

}

// ==========================
// Smooth Scroll
// ==========================

document.documentElement.style.scrollBehavior = "smooth";

// ==========================
// Fade Animation
// ==========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});