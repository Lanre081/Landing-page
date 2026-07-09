// ===============================
// COUNTDOWN TIMER
// ===============================

const trainingDate = new Date("July 24, 2026 09:00:00").getTime();

const countdown = setInterval(() => {

    const now = new Date().getTime();
    const distance = trainingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

    if (distance < 0) {

        clearInterval(countdown);

        document.querySelector(".timer").innerHTML =
            "<h2>The Training Has Started!</h2>";

    }

}, 1000);


// ===============================
// REGISTRATION FORM
// ===============================

const form = document.getElementById("registrationForm");
const modal = document.getElementById("successModal");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Validation

    const inputs = form.querySelectorAll("input");

    let valid = true;

    inputs.forEach(input => {

        if(input.hasAttribute("required") && input.value.trim() === ""){

            valid = false;

            input.style.borderColor = "red";

        }else{

            input.style.borderColor = "#ddd";

        }

    });

    if(!valid){

        alert("Please complete all required fields.");

        return;

    }

    // Meta Lead Event
    if (typeof fbq === "function") {
       fbq('track', 'CompleteRegistration');
    
    }

    modal.style.display = "flex";

    form.reset();

});

// ===============================
// CLOSE MODAL
// ===============================

window.addEventListener("click", function (e) {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

const whatsappBtn = document.getElementById("whatsappBtn");

if (whatsappBtn) {

    whatsappBtn.addEventListener("click", () => {

        if (typeof fbq === "function") {
            fbq('track', 'Contact');
        }

    });

}