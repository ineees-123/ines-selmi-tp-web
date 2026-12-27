// Récupérer les éléments HTML
const category = document.getElementById("category");
const valueInput = document.getElementById("value");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const convertButton = document.getElementById("convert-btn");
const swapButton = document.getElementById("swap-btn");
const result = document.getElementById("result");
const errorMessage = document.getElementById("error-message");

// Les unités disponibles
const units = {
    length: {
        m: 1,
        km: 1000,
        cm: 0.01
    },

    mass: {
        kg: 1,
        g: 0.001,
        lb: 0.453592
    },

    temperature: {
        c: "Celsius",
        f: "Fahrenheit",
        k: "Kelvin"
    }
};

// Remplir les listes des unités
function updateUnits() {

    const selectedCategory = category.value;
    const categoryUnits = units[selectedCategory];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    for (let unit in categoryUnits) {

        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = getUnitName(unit);

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = getUnitName(unit);

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    }

    // Choisir deux unités différentes par défaut
    toUnit.selectedIndex = 1;

    result.textContent = "0";
    errorMessage.textContent = "";
}

// Donner un nom complet aux unités
function getUnitName(unit) {

    const names = {
        m: "Mètre (m)",
        km: "Kilomètre (km)",
        cm: "Centimètre (cm)",
        kg: "Kilogramme (kg)",
        g: "Gramme (g)",
        lb: "Livre (lb)",
        c: "Celsius (°C)",
        f: "Fahrenheit (°F)",
        k: "Kelvin (K)"
    };

    return names[unit];
}

// Convertir les températures
function convertTemperature(value, from, to) {

    let celsius;

    // Convertir d'abord en Celsius
    if (from === "c") {
        celsius = value;
    } else if (from === "f") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    // Convertir de Celsius vers l'unité choisie
    if (to === "c") {
        return celsius;
    } else if (to === "f") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// Effectuer la conversion
function convert() {

    const value = parseFloat(valueInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    errorMessage.textContent = "";

    // Vérifier la valeur
    if (valueInput.value.trim() === "" || isNaN(value)) {
        errorMessage.textContent = "Veuillez entrer une valeur valide.";
        result.textContent = "0";
        return;
    }

    let answer;

    // Conversion des températures
    if (category.value === "temperature") {

        answer = convertTemperature(value, from, to);

    } else {

        // Conversion des longueurs et des masses
        const categoryUnits = units[category.value];

        const valueInBaseUnit = value * categoryUnits[from];

        answer = valueInBaseUnit / categoryUnits[to];
    }

    // Vérifier les températures impossibles
    if (
        category.value === "temperature" &&
        (from === "k" && value < 0 ||
         to === "k" && answer < 0)
    ) {
        errorMessage.textContent = "Cette température est impossible.";
        result.textContent = "0";
        return;
    }

    // Afficher le résultat avec deux chiffres après la virgule
    result.textContent = answer.toFixed(2) + " " + getUnitName(to);
}

// Bouton convertir
convertButton.addEventListener("click", convert);

// Changer de catégorie
category.addEventListener("change", updateUnits);

// Inverser les unités
swapButton.addEventListener("click", function() {

    const temporaryUnit = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporaryUnit;

    convert();
});

// Initialiser les unités au chargement
updateUnits();
