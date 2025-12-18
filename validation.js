document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("myform");
    const emailInput = document.getElementById("email");
    const zipInput = document.getElementById("zip");
    const cardInput = document.getElementById("cardnum");
    const termsInput = document.getElementById("terms");

    // Form submit event
    form.addEventListener("submit", function (event) {
        let isValid = true;

        // Reset errors
        resetErrors();

        // Email validation
        if (!emailInput.validity.valid) {
            showError("emailError", "Please enter a valid email address.");
            isValid = false;
        }

        // Zip code validation (DDDD-DDD)
        // Regex check in addition to HTML pattern
        const zipPattern = /^\d{4}-\d{3}$/;
        if (!zipPattern.test(zipInput.value)) {
            showError("zipError", "Postal code must be in format DDDD-DDD.");
            isValid = false;
        }

        // Card number validation
        if (cardInput.value.length < 13 || cardInput.value.length > 19) {
            showError("cardError", "Card number must be between 13 and 19 digits.");
            isValid = false;
        }

        // Terms validation
        if (!termsInput.checked) {
            showError("termsError", "You must agree to the terms and conditions.");
            isValid = false;
        }

        // If not valid, prevent submission
        if (!isValid) {
            event.preventDefault();
        } else {
            // Optional: alert for success if it was a real submission
        }
    });

    // Helper function to show error
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    // Helper function to clear all errors
    function resetErrors() {
        const errors = document.querySelectorAll(".error");
        errors.forEach(function (error) {
            error.textContent = "";
        });
    }

    // Optional: Real-time validation (clearing errors as user types)
    const inputs = form.querySelectorAll("input");
    inputs.forEach(input => {
        input.addEventListener("input", function () {
            // Find the corresponding error div and clear it
            const errorId = this.id + "Error";
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                errorElement.textContent = "";
            }
        });
    });
});
