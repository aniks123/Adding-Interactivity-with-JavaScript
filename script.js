
document.addEventListener('DOMContentLoaded', () => {
    

    const menuBtn = document.getElementById('menu-btn');
    const navList = document.getElementById('nav-list');


    menuBtn.addEventListener('click', () => {
        navList.classList.toggle('active'); 
    });


    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    contactForm.addEventListener('submit', (event) => {
        
        if (nameInput.value.trim() === "" || emailInput.value.trim() === "") {
            event.preventDefault(); 
            alert("Please do not forget to write your name and email!");
        } else {
        
            alert("Thank you, " + nameInput.value + "! I have received your message.");
        }
    });

    const themeBtn = document.getElementById('theme-toggle');

    themeBtn.addEventListener('click', () => {
        
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            themeBtn.textContent = "Switch to Light Mode";
        } else {
            themeBtn.textContent = "Switch to Dark Mode";
        }
    });
});