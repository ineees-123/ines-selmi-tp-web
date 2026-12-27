// 1. Menu pour telephone

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});

// Fermer le menu apres avoir choisi une page

const liens = document.querySelectorAll("#menu a");

liens.forEach(function(lien) {

    lien.addEventListener("click", function() {
        menu.classList.remove("active");
        menuBtn.textContent = "☰";
    });

});


// 2. Validation du formulaire de reservation

const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const date = document.getElementById("date").value;
    const personnes = document.getElementById("personnes").value;

    const dateChoisie = new Date(date + "T00:00:00");
    const aujourdHui = new Date();

    aujourdHui.setHours(0, 0, 0, 0);

    if (nom === "") {

        document.getElementById("reservationMessage").textContent =
            "Veuillez entrer votre nom.";

    } else if (date === "" || dateChoisie < aujourdHui) {

        document.getElementById("reservationMessage").textContent =
            "Veuillez choisir une date valide.";

    } else if (personnes === "") {

        document.getElementById("reservationMessage").textContent =
            "Veuillez choisir le nombre de personnes.";

    } else {

        document.getElementById("reservationMessage").textContent =
            "Merci " + nom + " ! Votre demande de réservation a été enregistrée.";

        reservationForm.reset();

    }

});
