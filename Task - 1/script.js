window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "#16366e";
    } else {
        navbar.style.backgroundColor = "#2454a6";
    }
});