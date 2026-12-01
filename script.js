
// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// TUTUP MENU SETELAH LINK DIKLIK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// PENCARIAN ARTIKEL

const searchInput = document.getElementById("searchInput");
const articles = document.querySelectorAll(".article-card");
const emptyMessage = document.getElementById("emptyMessage");

searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.toLowerCase();
    let visibleCount = 0;

    articles.forEach(article => {
        const content = article.textContent.toLowerCase();

        if (content.includes(keyword)) {
            article.style.display = "block";
            visibleCount++;
        } else {
            article.style.display = "none";
        }
    });

    emptyMessage.hidden = visibleCount !== 0;
});