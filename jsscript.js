// Show Offer
function showOffer() {
    document.getElementById("offer").innerHTML =
        "Special Offer: 10% discount on antibiotics today!";
}

// Dark Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Automatic Date & Time
setInterval(function () {
    document.getElementById("dateTime").innerHTML =
        "Current Date & Time: " + new Date().toLocaleString();
}, 1000);