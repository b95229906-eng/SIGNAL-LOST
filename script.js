
/* =================================
   SIGNAL LOST - GAME FUNCTIONALITY
================================= */

// GAME STATE

let gameStarted = false;

let inventory = [];

let currentRoom = "home";


// START GAME

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {

    gameStarted = true;

    document.getElementById("rooms").scrollIntoView({
        behavior: "smooth"
    });

    alert("Welcome to the station. Your mission begins now.");

});


// ROOM EXPLORATION

const roomButtons = document.querySelectorAll("#rooms button");

roomButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentRoom = button.textContent;

        alert("You entered: " + currentRoom);

    });

});


// INVENTORY SYSTEM

function collectItem(item) {

    if (!inventory.includes(item)) {

        inventory.push(item);

        updateInventory();

    }

}


function updateInventory() {

    const inventorySection = document.getElementById("inventory");

    inventorySection.innerHTML = `
        <h2>Inventory</h2>
        <p>Your collected items:</p>
        <p>${inventory.length === 0 ? "No items collected yet." : inventory.join(", ")}</p>
    `;

}


// ACCESS TERMINAL

const puzzleInput = document.querySelector("#puzzle input");

const puzzleButton = document.querySelector("#puzzle button");

puzzleButton.addEventListener("click", function () {

    const accessCode = puzzleInput.value.trim();

    if (accessCode === "2048") {

        alert("ACCESS GRANTED. Communication system unlocked.");

        collectItem("Access Key");

    } else {

        alert("ACCESS DENIED. Incorrect access code.");

    }

});


// INITIAL GAME MESSAGE

console.log("SIGNAL LOST initialized successfully.");
console.log("Waiting for player interaction...");
