/* ================= SEARCH ================= */

const searchInput = document.getElementById("searchInput");

const movieCards = document.querySelectorAll(".movie-card");


searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    movieCards.forEach(function (movie) {

        const title = movie.dataset.title.toLowerCase();

        if (title.includes(searchValue)) {

            movie.style.display = "block";

        } else {

            movie.style.display = "none";

        }

    });

});


/* ================= WATCH MOVIE ================= */

function watchMovie(movieName) {

    alert("سيتم تشغيل الفيلم: " + movieName);

    /*
    لاحقاً يمكن استبدال هذا الكود بصفحة مشاهدة حقيقية:

    window.location.href = "watch.html";

    */

}


/* ================= MOVIE CLICK ================= */

movieCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const movieName = card.dataset.title;

        alert("تم اختيار فيلم: " + movieName);

    });

});


/* ================= LOGIN ================= */

const loginButton = document.querySelector(".login-btn");

loginButton.addEventListener("click", function () {

    alert("صفحة تسجيل الدخول ستكون متاحة قريباً");

});


/* ================= CATEGORY CLICK ================= */

const categories = document.querySelectorAll(".category-card");

categories.forEach(function (category) {

    category.addEventListener("click", function () {

        const categoryName = category.querySelector("span").textContent;

        alert("تم اختيار تصنيف: " + categoryName);

    });

});