
// 1. DARK / LIGHT MODE

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
});


// 2. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Email is required!";
    } 
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address!";
    } 
    else {
        emailError.textContent = "Email is valid!";
        emailError.style.color = "green";
    }
});


// 3. BACK TO TOP BUTTON

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function() {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
