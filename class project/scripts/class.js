//const hamburger = document.getElementById('hamburger'); 
const navLinks = document.querySelector('.nav-links');
/*
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
*/

//code for the contact section
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Here you can add code to handle form submission, like sending data to a server
    console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);
    alert('Thank you for contacting us!');
    contactForm.reset();
});



// Code for image slider
const slides = document.querySelectorAll('.slides img');
let slideIndex = 0;
let intervalId = null;

document.addEventListener('DOMContentLoaded', initializeSlider);

function initializeSlider(){

    if(slides.length > 0){
        slides[slideIndex].classList.add('displaySlide');

        intervalId = setInterval(nextSlide, 4000);
    }
}

function showSlide(index){

    if(index >= slides.length){
        slideIndex = 0;
    }
    else if(index < 0){
        slideIndex = slides.length - 1;
    }

    slides.forEach((slide) => {
       slide.classList.remove('displaySlide')
    });

    slides[slideIndex].classList.add('displaySlide');
}

function nextSlide(){
  slideIndex++;
  showSlide(slideIndex);
}

function prevSlide(){
    clearInterval(intervalId);
    slideIndex--;
    showSlide(slideIndex);
}

