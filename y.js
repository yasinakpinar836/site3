// app.js

// Change this variable to update the start date
const START_DATE = '2022-02-14T20:00:00';

// Smooth Scroll for Navigation
document.querySelectorAll('.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Relationship Counter
function updateCounter() {
    const start = new Date(START_DATE);
    const now = new Date();
    let diff = now - start;

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    diff -= years * (1000 * 60 * 60 * 24 * 365);

    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
    diff -= months * (1000 * 60 * 60 * 24 * 30);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);

    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);

    const seconds = Math.floor(diff / 1000);

    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

setInterval(updateCounter, 1000);
updateCounter(); // Initial call

// Notes with LocalStorage
const myNote = document.getElementById('my-note');
const theirNote = document.getElementById('their-note');

// Load from localStorage
myNote.value = localStorage.getItem('myNote') || '';
theirNote.value = localStorage.getItem('theirNote') || '';

// Auto-save on input
myNote.addEventListener('input', () => localStorage.setItem('myNote', myNote.value));
theirNote.addEventListener('input', () => localStorage.setItem('theirNote', theirNote.value));

function clearNote(id) {
    const note = document.getElementById(id);
    note.value = '';
    localStorage.removeItem(id === 'my-note' ? 'myNote' : 'theirNote');
}

// Lightbox Functions
function openLightbox(src, alt) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    img.src = src;
    img.alt = alt;
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

// Scroll-Trigger Animations
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// Minify tip: You can minify this JS manually or use a tool like uglifyjs