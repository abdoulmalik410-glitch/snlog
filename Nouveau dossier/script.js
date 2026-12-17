
/* ========================================
   1. MENU DE NAVIGATION MOBILE
======================================== */

// Sélection des éléments HTML
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationLinks = document.querySelectorAll(".nav-links a");

// Ouvrir et fermer le menu
if (menuToggle && navLinks) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const menuIsOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", menuIsOpen);

        menuToggle.textContent = menuIsOpen ? "✕" : "☰";

    });

    // Fermer le menu après avoir cliqué sur un lien
    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

    // Fermer le menu si on clique en dehors
    document.addEventListener("click", (event) => {

        const clickInsideMenu = navLinks.contains(event.target);
        const clickOnButton = menuToggle.contains(event.target);

        if (!clickInsideMenu && !clickOnButton) {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}


/* ========================================
   2. ANIMATIONS AU DEFILEMENT
======================================== */

// Sélection des éléments à animer
const elementsToAnimate = document.querySelectorAll(
    ".section, .service-card"
);

// Ajouter automatiquement la classe reveal
elementsToAnimate.forEach(element => {
    element.classList.add("reveal");
});

// Observer les éléments pendant le défilement
const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            // Arrêter d'observer l'élément déjà animé
            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

// Observer chaque élément
elementsToAnimate.forEach(element => {
    observer.observe(element);
});


/* ========================================
   3. ANNEE AUTOMATIQUE DANS LE FOOTER
======================================== */

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ========================================
   4. MESSAGE DANS LA CONSOLE
======================================== */

console.log("SNLOG : site web chargé avec succès !");
