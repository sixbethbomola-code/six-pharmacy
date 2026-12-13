// SERVICES PAGE SCRIPT

document.addEventListener("DOMContentLoaded", function () {

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {

        // Hover effect
        card.addEventListener("mouseover", function() {
            card.style.backgroundColor = "#e6f7ff";
            card.style.transition = "0.3s";
        });

        card.addEventListener("mouseout", function() {
            card.style.backgroundColor = "";
        });

        // Click event
        card.addEventListener("click", function() {
            alert("Thank you for choosing our service!");
        });

    });

});