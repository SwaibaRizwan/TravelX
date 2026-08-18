const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get values from inputs
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Error elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMessage = document.getElementById("successMessage");

    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;


    // Name validation
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }


    // Email validation
    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } 
    else if (!email.includes("@")) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }


    // Message validation
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    }


    // If everything is valid
    if (isValid) {

        successMessage.textContent =
            "Your message has been sent successfully!";

        // Clear the form
        contactForm.reset();
    }

});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();


    // Get input values

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const message =
        document.getElementById("message").value.trim();


    // Get error elements

    const nameError =
        document.getElementById("nameError");

    const emailError =
        document.getElementById("emailError");

    const subjectError =
        document.getElementById("subjectError");

    const messageError =
        document.getElementById("messageError");

    const successMessage =
        document.getElementById("successMessage");


    // Clear previous messages

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";


    let isValid = true;


    // NAME VALIDATION

    if (name === "") {

        nameError.textContent =
            "Please enter your name.";

        isValid = false;

    }


    // EMAIL VALIDATION

    if (email === "") {

        emailError.textContent =
            "Please enter your email.";

        isValid = false;

    }

    else if (!email.includes("@") || !email.includes(".")) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;

    }


    // SUBJECT VALIDATION

    if (subject === "") {

        subjectError.textContent =
            "Please enter a subject.";

        isValid = false;

    }


    // MESSAGE VALIDATION

    if (message === "") {

        messageError.textContent =
            "Please enter your message.";

        isValid = false;

    }

    else if (message.length < 10) {

        messageError.textContent =
            "Message must be at least 10 characters.";

        isValid = false;

    }


    // SUCCESS

    if (isValid) {

        successMessage.textContent =
            "✓ Thank you! Your message has been sent successfully.";

        contactForm.reset();

    }

});

