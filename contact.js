// CONTACT PAGE SCRIPT

function validateForm() {

    let name = document.getElementById("name").value.trim();
    let comment = document.querySelector("textarea").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    if (comment === "") {
        alert("Please write your comment.");
        return false;
    }

    alert("Thank you " + name + " for your feedback!");
    return true;
}