document.querySelectorAll('.profile').forEach(profile => {
    profile.addEventListener('click', () => {
        alert(`You clicked on ${profile.querySelector('.profile-name').textContent}'s profile!`);
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(span => span.classList.toggle('active'));
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target) && nav.classList.contains('active')) {
        nav.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans.forEach(span => span.classList.remove('active'));
    }
});