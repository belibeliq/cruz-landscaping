
const form = document.getElementById("quote-form");
const formMessage = document.getElementById("form-message");

if (form && formMessage) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = form.querySelector('button[type="submit"]');

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                form.reset();

                formMessage.textContent =
                    "Thank you for contacting Cruz Landscaping! We've received your quote request and will get back to you soon.";

                formMessage.style.color = "green";
            } else {
                throw new Error("Submission failed");
            }
        } catch (error) {
            formMessage.textContent =
                "Sorry, something went wrong. Please try again.";

            formMessage.style.color = "red";
        }

        submitButton.disabled = false;
        submitButton.textContent = "Submit Quote Request";
    });
}
