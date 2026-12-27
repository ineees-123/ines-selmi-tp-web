// Récupérer les éléments HTML
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const tasksLeft = document.getElementById("tasks-left");
const errorMessage = document.getElementById("error-message");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedButton = document.getElementById("clear-completed");

// Récupérer les tâches sauvegardées
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

let currentFilter = "all";

// Sauvegarder les tâches dans localStorage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Afficher les tâches
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Partie gauche : case à cocher et texte
        const content = document.createElement("div");
        content.className = "task-content";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Marquer la tâche comme terminée");

        const span = document.createElement("span");
        span.textContent = task.text;

        // Changer l'état de la tâche
        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        content.appendChild(checkbox);
        content.appendChild(span);

        // Bouton supprimer
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            displayTasks();
        });

        li.appendChild(content);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // Calculer les tâches restantes
    const remainingTasks = tasks.filter(task => !task.completed).length;

    if (remainingTasks <= 1) {
        tasksLeft.textContent = remainingTasks + " tâche restante";
    } else {
        tasksLeft.textContent = remainingTasks + " tâches restantes";
    }
}

// Ajouter une nouvelle tâche
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    // Vérifier si le champ est vide
    if (taskText === "") {
        errorMessage.textContent = "Veuillez écrire une tâche.";
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";
    errorMessage.textContent = "";

    currentFilter = "all";

    filterButtons.forEach(button => {
        button.classList.remove("active");

        if (button.dataset.filter === "all") {
            button.classList.add("active");
        }
    });

    displayTasks();
});

// Changer les filtres
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });
});

// Supprimer toutes les tâches terminées
clearCompletedButton.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    displayTasks();
});

// Afficher les tâches au chargement de la page
displayTasks();
