// ========================================
// SOL PORTFOLIO - MAIN JAVASCRIPT
// ========================================

// 1. CONTACT FORM - SEND MESSAGE TO BACKEND
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const message = document.getElementById("message")?.value.trim();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {
            const response = await fetch
            ("https://sol-portfolio-1.onrender.com/api/contact", 
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        message
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Message could not be sent."
                );
            }

            alert(result.message || "Thank you! Your message has been received.");
contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            alert(
                error.message ||
                "Unable to send your message. Please try again."
            );

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Send Message";
            }
        }
    });
}


// 2. COPY EMAIL ADDRESS
const copyEmailButton = document.getElementById("copyEmail");

if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(
                "solcambel610@gmail.com"
            );

            alert("Email address copied successfully!");

        } catch (error) {
            console.error("Copy email error:", error);
            alert("Unable to copy email address.");
        }
    });
}


// 3. AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 4. OPTIONAL CONTACT BUTTON
const contactButton = document.getElementById("contactButton");

if (contactButton) {
    contactButton.addEventListener("click", () => {
        alert("Thanks for visiting my portfolio!");
    });
}