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
const popup = document.getElementById('contactForm');

window.addEventListener('click', (event) => {
    const target = event.target;
    if (
        target instanceof Element &&
        popup.classList.contains('show') &&
        !popup.contains(target) &&
        !target.closest('.btn-contact')
    ) {
        popup.classList.remove('show');
    }
});

function toggleForm() {
    var popup = document.getElementById("contactForm");
    popup.classList.toggle("show");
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


/*Slideshow*/
$("#slideshow > div:gt(0)").hide();

setInterval(function() {
    $('#slideshow > div:first')
    .fadeOut(1000)
    .next()
    .fadeIn(1000)
    .end()
    .appendTo('#slideshow');
}, 6000);