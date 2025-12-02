const button = document.getElementsByClassName("btn");
const paragraph = document.getElementById("paragraph");
const input = document.getElementsByClassName("input2");
const errorIcon = document.getElementById("errorIcon");

button[0].addEventListener("click", function () {

    if (input[0].value === "gagearnold28@gmail.com") {
        paragraph.textContent = "Thank you!";
        paragraph.style.color = "green";
        errorIcon.style.display = "none";
    } else {
        paragraph.textContent = "Please provide a valid email";
        errorIcon.style.display = "block";
        paragraph.style.color = "hsl(0, 93%, 68%)";
    }

});




