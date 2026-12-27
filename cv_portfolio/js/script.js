// 1. Mode sombre et mode clair

const modeBtn = document.getElementById("modeBtn");

modeBtn.addEventListener("click", function() {

    document.body.classList.toggle("sombre");

    if (document.body.classList.contains("sombre")) {
        modeBtn.textContent = "☀ Mode clair";
    } else {
        modeBtn.textContent = "☾ Mode sombre";
    }

});


// 2. Afficher plus de competences

const plusBtn = document.getElementById("plusBtn");
const plusCompetences = document.getElementById("plusCompetences");

plusBtn.addEventListener("click", function() {

    if (plusCompetences.style.display === "block") {

        plusCompetences.style.display = "none";
        plusBtn.textContent = "Voir plus de compétences ↓";

    } else {

        plusCompetences.style.display = "block";
        plusBtn.textContent = "Voir moins ↑";

    }

});


// 3. Validation du formulaire de contact

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Merci ! Votre message a été enregistré.";

    contactForm.reset();

});


// 4. Bouton retour en haut

const hautBtn = document.getElementById("hautBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 250) {
        hautBtn.style.display = "block";
    } else {
        hautBtn.style.display = "none";
    }

});

hautBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
