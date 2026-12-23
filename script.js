
// ======================================
// SMARTTECH INNOVATION
// EMAILJS AND MOBILE NAVIGATION
// ======================================


// 1. EMAILJS CONFIGURATION

emailjs.init({
    publicKey: "YrYvDQsOgCSN09gLN"
});


// 2. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.innerHTML = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu when a navigation link is clicked

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.innerHTML = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// 3. CONTACT FORM EMAIL DELIVERY

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

const submitButton = document.getElementById("submit-button");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        submitButton.disabled = true;

        submitButton.textContent = "Sending...";

        formStatus.textContent = "Sending your enquiry. Please wait.";


        emailjs.sendForm(

            "service_danny",

            "template_ri819nj",

            contactForm

        )

        .then(function () {

            formStatus.textContent =
                "Thank you! Your enquiry has been sent successfully.";

            contactForm.reset();

            submitButton.disabled = false;

            submitButton.textContent = "Send Enquiry";

        })

        .catch(function (error) {

            console.error("EmailJS Error:", error);

            formStatus.textContent =
                "Sorry, your enquiry could not be sent. Please try again.";

            submitButton.disabled = false;

            submitButton.textContent = "Send Enquiry";

        });

    });

}
