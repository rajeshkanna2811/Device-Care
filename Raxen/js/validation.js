
const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const formStatus = document.getElementById("formStatus");

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error-message").forEach(error => {
        error.textContent = "";
    });

    formStatus.textContent = "";
}

function validateForm() {
    clearErrors();

    let isValid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Name validation
    if (name.length < 3) {
        showError("nameError", "Name must contain at least 3 characters.");
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email address.");
        isValid = false;
    }

    // Subject validation
    if (subject.length < 3) {
        showError("subjectError", "Subject must contain at least 3 characters.");
        isValid = false;
    }

    // Message validation
    if (message.length < 10) {
        showError("messageError", "Message must contain at least 10 characters.");
        isValid = false;
    }

    return isValid;
}

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (validateForm()) {
        formStatus.textContent =
            "Your form has passed validation successfully!";

        formStatus.style.color = "#27AE60";

        contactForm.reset();
    } else {
        formStatus.textContent =
            "Please correct the errors above.";

        formStatus.style.color = "#E5484D";
    }
});
