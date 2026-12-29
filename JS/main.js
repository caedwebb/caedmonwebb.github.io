/*Fade-in effect*/

/*Full opacity class*/
document.body.classList.add('fade-out');

/*0-opacity class, gets removed 1 animation frame after DOM is loaded*/
window.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(() => {
        document.body.classList.remove('fade-out');
        linkedinButton.classList.add('hidden')
    });
});


/*Form Validation*/
function validateForm() {
    let x = document.forms["contactForm"]["fName"].value;
    let y = document.forms["contactForm"]["lName"].value;
    let z = document.forms["contactForm"]["email"].value;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (x == "" || y == "" || z == "") {
        alert("Please fill out Name and Email before submitting.");
        return false;
    } else if (!re.test(String(z).toLowerCase())) {
        alert("Please enter a valid email address.");
        return false;
    } else { 
        alert("Thanks for reaching out!");
        return false;
    }
}

/*Form Popup show & hide*/
function openForm() {
    document.getElementById("contactForm").classList.add("is-open");
}

function closeForm() {
    document.getElementById("contactForm").classList.remove("is-open");
}

/*Function to animate linkedin button when user scrolls to bottom of page*/
const linkedinButton = document.querySelector('.footer-btn');
let hasAnimated = false;

window.addEventListener('scroll', () => {
    const atBottom = 
        window.scrollY + window.innerHeight >= 
        document.documentElement.scrollHeight - .5;
    
    if (atBottom && !hasAnimated && linkedinButton) {
        requestAnimationFrame(() => {
            linkedinButton.classList.remove('hidden')
            linkedinButton.classList.add('animate-in');
            hasAnimated = true;
    })
};
}, { passive: true});
