// Hulatun nato nga ma-load ang tibuok HTML sa dili pa mo-andar ang JS
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MOBILE NAVIGATION TOGGLE ---
    // Pilion nato ang button ug ang listahan sa menu
    const menuBtn = document.getElementById('menu-btn');
    const navList = document.getElementById('nav-list');

    // Inig click sa "☰ Menu" button, tago-on o ipakita ang menu
    menuBtn.addEventListener('click', () => {
        navList.classList.toggle('active'); // Kini nga 'active' class naa sa imong CSS
    });


    // --- 2. FORM VALIDATION ---
    // Pilion nato ang form ug ang mga input fields
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    contactForm.addEventListener('submit', (event) => {
        // I-check kung blangko ba ang Name o Email
        if (nameInput.value.trim() === "" || emailInput.value.trim() === "") {
            event.preventDefault(); // Pugngan ang pag-submit/pag-refresh sa page
            alert("Please do not forget to write your name and email!");
        } else {
            // Kung naay sulod, mo-display og success message
            alert("Thank you, " + nameInput.value + "! I have received your message.");
        }
    });


    // --- 3. DARK MODE TOGGLE ---
    // Pilion ang theme switch button
    const themeBtn = document.getElementById('theme-toggle');

    themeBtn.addEventListener('click', () => {
        // I-toggle ang 'dark-mode' class sa <body> tag
        document.body.classList.toggle('dark-mode');

        // Usbon ang text sa button para interactive tan-awon
        if (document.body.classList.contains('dark-mode')) {
            themeBtn.textContent = "Switch to Light Mode";
        } else {
            themeBtn.textContent = "Switch to Dark Mode";
        }
    });
});