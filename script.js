function changeLanguage() {
    alert("Language switching feature coming soon!");
}

function openBookingForm() {
    alert("Booking form coming soon!");
}
function changeLanguage() {
    alert("Language switching coming soon!");
}

function openBookingForm() {
    alert("Booking form coming soon!");
}
let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll(".slide");
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    const slider = document.querySelector(".slider-container");
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Auto play every 5 seconds
setInterval(() => nextSlide(), 5000);
document.querySelector("#booking-form form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Your booking request has been sent! We'll contact you soon.");
});
