
/* ======================================
   EMAILJS CONFIGURATION
====================================== */

(function () {

    emailjs.init({
        publicKey: "ph-BtToH_8uuflmD9"
    });

})();


/* ======================================
   CONTACT FORM
====================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Portfolio JavaScript loaded!");

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (!contactForm) {
        console.error("Contact form not found!");
        return;
    }

    console.log("Contact form detected!");

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        console.log("Form submitted!");

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (formStatus) {
            formStatus.textContent = "Sending message...";
            formStatus.style.color = "#ff9800";
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = "SENDING...";
        }

        try {

            if (typeof emailjs === "undefined") {
                throw new Error("EmailJS library is not loaded!");
            }

            const response = await emailjs.sendForm(
                "service_e8evtsg",
                "template_7iejxpo",
                contactForm
            );

            console.log("Email sent:", response);

            if (formStatus) {
                formStatus.textContent =
                    "Message sent successfully!";

                formStatus.style.color = "#00c853";
            }

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS Error:", error);

            if (formStatus) {
                formStatus.textContent =
                    "Unable to send message. Please try again.";

                formStatus.style.color = "#ff4444";
            }

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML =
                    'SEND MESSAGE <span>→</span>';
            }

        }

    });


    /* ======================================
       SCROLL REVEAL ANIMATION
    ====================================== */

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });


    /* ======================================
       MOBILE NAVIGATION
    ====================================== */

    const menuToggle = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            menuToggle.textContent =
                navLinks.classList.contains("active") ? "✕" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";

            });

        });

    }


    /* ======================================
       CURRENT YEAR
    ====================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
