/*Fade-in effect*/

/*Full opacity class*/
document.body.classList.add('fade-out');

/*0-opacity class, gets removed 1 animation frame after DOM is loaded*/
window.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(() => {
        document.body.classList.remove('fade-out');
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
    document.getElementById("contactForm").style.display = "block";
}

function closeForm() {
    document.getElementById("contactForm").style.display = "none";
}