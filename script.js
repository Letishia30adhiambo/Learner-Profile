// ======================================
// LEARNER PROFILE WELCOME MESSAGES
// ======================================

const profileBtn = document.querySelector("#profileBtn");

const profileMessage = document.querySelector("#profileMessage");

const welcomeMessages = [

    "Welcome to my digital learner profile! 👋",

    "I am excited to share my coding journey with you! 💻",

    "Every day is an opportunity to learn something new. 📚",

    "I am developing my skills in HTML, CSS, and JavaScript. 🚀",

    "My goal is to become a confident and creative web developer. 🌐",

    "I believe practice makes me better at coding. 💡",

    "Welcome to my learning space! Let's explore technology together. ✨"

];

let messageIndex = 0;


if (profileBtn) {

    profileBtn.addEventListener("click", function () {

        profileMessage.textContent =
            welcomeMessages[messageIndex];

        messageIndex++;

        if (messageIndex >= welcomeMessages.length) {

            messageIndex = 0;

        }

    });

}


// ======================================
// ADD NEW CODING GOAL
// ======================================

const goalInput = document.querySelector("#goalInput");
const addGoalBtn = document.querySelector("#addGoalBtn");
const goalMessage = document.querySelector("#goalMessage");

if (addGoalBtn) {

    addGoalBtn.addEventListener("click", function () {

        const goal = goalInput.value.trim();

        if (goal === "") {

            goalMessage.textContent =
                "Please enter a coding goal.";

            return;
        }

        let goals =
            JSON.parse(localStorage.getItem("goals")) || [];

        goals.push(goal);

        localStorage.setItem(
            "goals",
            JSON.stringify(goals)
        );

        goalMessage.textContent =
            "Goal added successfully! 🎉";

        goalInput.value = "";

    });

}


// ======================================
// DISPLAY MULTIPLE CODING GOALS
// ======================================

const goalList = document.querySelector("#goalList");

if (goalList) {

    let goals =
        JSON.parse(localStorage.getItem("goals")) || [];

    goals.forEach(function (goal) {

        const newGoal = document.createElement("li");

        newGoal.textContent = goal;

        goalList.appendChild(newGoal);

    });

}


// ======================================
// TECHIE OF THE DAY
// ======================================

const techies = [
    {
        name: "Grace Hopper",
        description: "A computer scientist who helped develop early programming languages and compiler technology.",
        image: "images/grace-hopper.jpg"
    },

    {
        name: "Guido van Rossum",
        description: "The creator of the Python programming language.",
        image: "images/guido-van-rossum.jpg"
    },

    {
        name: "Brendan Eich",
        description: "The creator of JavaScript, one of the most important languages for web development.",
        image: "images/brendan-eich.jpg"
    },

    {
        name: "Tim Berners-Lee",
        description: "The inventor of the World Wide Web.",
        image: "images/tim-berners-lee.jpg"
    }
];

let currentTechie = 0;

document.getElementById("nextTechie").addEventListener("click", function () {

    currentTechie++;

    if (currentTechie >= techies.length) {
        currentTechie = 0;
    }

    document.getElementById("techieName").textContent =
        techies[currentTechie].name;

    document.getElementById("techieDescription").textContent =
        techies[currentTechie].description;

    document.getElementById("techieImage").src =
        techies[currentTechie].image;

    document.getElementById("techieImage").alt =
        techies[currentTechie].name;
});


// ======================================
// INTERACT WITH WEBPAGE
// ======================================

const messageBtn = document.querySelector("#messageBtn");
const colorBtn = document.querySelector("#colorBtn");
const resetBtn = document.querySelector("#resetBtn");
const interactionText = document.querySelector("#interactionText");


// SHOW MESSAGE

if (messageBtn) {

    messageBtn.addEventListener("click", function () {

        interactionText.textContent =
            "You are interacting with the webpage using JavaScript! 🎉";

    });

}


// CHANGE BACKGROUND

if (colorBtn) {

    colorBtn.addEventListener("click", function () {

        document.body.classList.toggle("beautiful-background");

        interactionText.textContent =
            "The background has changed! ✨";

    });

}


// RESET

if (resetBtn) {

    resetBtn.addEventListener("click", function () {

        document.body.classList.remove("beautiful-background");

        interactionText.textContent =
            "Click a button to interact with the webpage.";

    });

}
