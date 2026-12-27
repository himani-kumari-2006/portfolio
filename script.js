
// Mobile Menu
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// Current Year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Certificate Filters
const filterButtons = document.querySelectorAll(".filter-btn");
const certificateCards = document.querySelectorAll(".certificate-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        certificateCards.forEach(card => {
            if (
                filter === "all" ||
                card.dataset.category === filter
            ) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// Copy Email
const copyEmailButton = document.getElementById("copy-email");

if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(
                "himanikumaribgs112006@gmail.com"
            );
            copyEmailButton.innerHTML = "Copied!";
        } catch (error) {
            alert("Please copy the email manually.");
        }
    });
}

// Contact Form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("visitor-name").value;
        const email = document.getElementById("visitor-email").value;
        const message = document.getElementById("visitor-message").value;

        const subject = encodeURIComponent("Portfolio Contact Message");
        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:himanikumaribgs112006@gmail.com?subject=" +
            subject + "&body=" + body;
    });
}
