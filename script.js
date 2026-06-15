// Mobile menu toggle (add this if you want a hamburger menu)
// You can add more interactive features later

// Example: Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ====================================
// HERO BACKGROUND SLIDER
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    // If no slides found, exit
    if (slides.length === 0) {
        console.log('No slider found');
        return;
    }

    console.log('Slider found with', slides.length, 'slides');

    function showSlide(index) {
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        slides[index].classList.add('active');
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentSlide = index;
    }

    function nextSlide() {
        let newIndex = currentSlide + 1;
        if (newIndex >= slides.length) {
            newIndex = 0;
        }
        showSlide(newIndex);
    }

    function startAutoSlide() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            showSlide(index);
            startAutoSlide();
        });
    });

    startAutoSlide();
});

// Example: Simple form validation for contact page
function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    
    if(name && name.value === '') {
        alert('Please enter your name');
        return false;
    }
    
    if(email && email.value === '') {
        alert('Please enter your email');
        return false;
    }
    
    return true;
}