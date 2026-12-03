
// ======================================
// 1. CONTACT FORM
// ======================================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");


// Get existing responses from localStorage
function getResponses() {

    return JSON.parse(
        localStorage.getItem("responses")
    ) || [];

}


// ======================================
// 2. FORM SUBMISSION
// ======================================

contactForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // Validate empty fields
    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please fill all the fields.";

        return;

    }


    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        return;

    }


    // Create response object
    const response = {

        name: name,

        email: email,

        subject: subject,

        message: message,

        timestamp: new Date().toLocaleString()

    };


    // Get previous responses
    let responses = getResponses();


    // Add new response
    responses.push(response);


    // Store responses in JSON format
    localStorage.setItem(
        "responses",
        JSON.stringify(responses)
    );


    // Display success message
    formStatus.textContent = "Your message has been sent successfully!";

    formStatus.style.color = "green";


    // Clear form
    contactForm.reset();

});
