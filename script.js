/* Pixie Stick's Bakery - smooth page behaviors */

// Tell the CSS that JavaScript is running (the fade-in effects only turn on when it is)
document.documentElement.classList.add('js');

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Fade and slide elements in as they scroll into view
var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(function (element) {
    revealObserver.observe(element);
});

// 2. Back-to-top button: show it after scrolling down, glide to the top when clicked
var topButton = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
    topButton.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

topButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});
