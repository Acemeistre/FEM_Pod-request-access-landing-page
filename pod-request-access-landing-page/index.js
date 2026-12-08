// 1. Grab the HTML elements we need to interact with
const form = document.querySelector(".request-wrapper");
const input = document.querySelector("input");
const errorMsg = document.querySelector(".error-msg");

// 2. Regex pattern to check for a valid email structure
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 3. Listen for the form being submitted (via button click or pressing enter)
form.addEventListener("submit", (e) => {
    // Stop the browser from reloading the page on submit
    e.preventDefault();
    const emailValue = input.value.trim();
    // Add an if statement for empty inputs
    if (emailValue === "" || !emailPattern.test(emailValue)) {
        // Set a message in the text of .errorMsg for an empty input
        errorMsg.textContent = emailValue === ""
        ? "Oops! Please add your email"
        : "Oops! Please check your email";
        // Add the .error class so CSS reveals the red border and error message
        form.classList.add("error");
        errorMsg.classList.add("error");

        // Tell screen readers the input currently had an invalid value
        input.setAttribute("aria-invalid", "true");
    } else {
        // Email is valid: remove the .error classes to hide all error styling
        form.classList.remove("error");
        errorMsg.classList.remove("error");
        errorMsg.textContent = "";
        
        // Tell screen readers the input is valid again and clear the field
        input.setAttribute("aria-invalid", "false");
        input.value = "";
    }
});