// ======================================
// LEARNER PROFILE
// ======================================

const profileBtn = document.querySelector("#profileBtn");

const profileMessage = document.querySelector("#profileMessage");

if (profileBtn) {

    profileBtn.addEventListener("click", function () {

        profileMessage.textContent =
            "Welcome to my digital learner profile!";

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


        // Save goal in browser

        let goals =
            JSON.parse(localStorage.getItem("goals")) || [];


        goals.push(goal);


        localStorage.setItem(
            "goals",
            JSON.stringify(goals)
        );


        goalMessage.textContent =
            "Goal added successfully!";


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

        const newGoal =
            document.createElement("li");

        newGoal.textContent = goal;

        goalList.appendChild(newGoal);

    });

}


// ======================================
// TECHIE OF THE DAY
// ======================================

const techies = [

    {
        name: "Tim Berners-Lee",
        info: "Creator of the World Wide Web."
    },

    {
        name: "Ada Lovelace",
        info: "One of the first computer programmers."
    },

    {
        name: "Grace Hopper",
        info: "Computer scientist and programmer."
    },

    {
        name: "Guido van Rossum",
        info: "Creator of Python."
    },

    {
        name: "James Gosling",
        info: "Creator of Java."
    }

];


const techieBtn =
    document.querySelector("#techieBtn");

const techieName =
    document.querySelector("#techieName");

const techieInfo =
    document.querySelector("#techieInfo");


if (techieBtn) {

    techieBtn.addEventListener("click", function () {

        const randomNumber =
            Math.floor(Math.random() * techies.length);


        const selectedTechie =
            techies[randomNumber];


        techieName.textContent =
            selectedTechie.name;


        techieInfo.textContent =
            selectedTechie.info;

    });

}


// ======================================
// INTERACT WITH WEBPAGE
// ======================================

const messageBtn =
    document.querySelector("#messageBtn");

const colorBtn =
    document.querySelector("#colorBtn");

const resetBtn =
    document.querySelector("#resetBtn");

const interactionText =
    document.querySelector("#interactionText");


// Show Message

if (messageBtn) {

    messageBtn.addEventListener("click", function () {

        interactionText.textContent =
            "You are interacting with the webpage using JavaScript! 🎉";

    });

}


// Change Background

if (colorBtn) {

    colorBtn.addEventListener("click", function () {

        document.body.classList.toggle(
            "change-background"
        );

    });

}


// Reset

if (resetBtn) {

    resetBtn.addEventListener("click", function () {

        interactionText.textContent =
            "Click a button below.";

        document.body.classList.remove(
            "change-background"
        );

    });

}