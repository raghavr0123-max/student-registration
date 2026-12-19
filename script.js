const form = document.getElementById("registrationForm");
const errorMsg = document.getElementById("errorMsg");

// 1. Fill the form with saved answers (so the Edit button works)
const saved = JSON.parse(localStorage.getItem("studentData") || "{}");
for (const key in saved) {
    if (form.elements[key] && key !== "consent") {
        form.elements[key].value = saved[key];
    }
}

// 2. When the form is submitted
form.addEventListener("submit", function (event) {
    event.preventDefault();                         // stop the page from reloading

    if (!form.checkValidity()) {                    // something is missing or wrong
        errorMsg.textContent = "Please fill in all required fields correctly.";
        form.reportValidity();
        return;
    }

    const student = Object.fromEntries(new FormData(form));   // all answers in one object
    localStorage.setItem("studentData", JSON.stringify(student));
    window.location.href = "summary.html";
});
 
// 3. When the form is reset: clear the message AND the saved data
form.addEventListener("reset", function () {
    errorMsg.textContent = "";
    localStorage.removeItem("studentData");
});