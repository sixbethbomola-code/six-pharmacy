// ABOUT PAGE SCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // Welcome message
    console.log("Welcome to Morogoro Pharmacy Store - About Us Page");

    // Card hover effect
    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        card.addEventListener("mouseover", function() {
            card.style.transform = "scale(1.05)";
            card.style.transition = "0.3s";
        });

        card.addEventListener("mouseout", function() {
            card.style.transform = "scale(1)";
        });
    });

    // Highlight table rows
    let rows = document.querySelectorAll("table tr");

    rows.forEach(function(row) {
        row.addEventListener("mouseover", function() {
            row.style.backgroundColor = "#f2f2f2";
        });

        row.addEventListener("mouseout", function() {
            row.style.backgroundColor = "";
        });
    });

});