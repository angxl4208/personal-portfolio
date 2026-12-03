
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    formStatus.textContent = "Sending your message...";

    try {
        const response = await fetch(SCRIPT_URL, {
            method: "POST",
            body: JSON.stringify({
                action: "submit",
                name,
                email,
                subject,
                message
            })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Unable to send message.");
        }

        formStatus.textContent = "Your message has been sent successfully!";
        formStatus.style.color = "green";
        contactForm.reset();

    } catch (error) {
        console.error("Contact form error:", error);
        formStatus.textContent =
            "Unable to send your message. Please try again.";
        formStatus.style.color = "red";

    } finally {
        submitButton.disabled = false;
    }
});
