/* Pixie Stick's Bakery - smooth page behaviors */

// Tell the CSS that JavaScript is running (the fade-in effects only turn on when it is)
document.documentElement.classList.add('js');

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var navLinks = document.querySelectorAll('nav a[href^="#"]');
var sections = document.querySelectorAll('main section[id]');

// 1. Highlight the nav link for the section that is currently in view
var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            var id = entry.target.id === 'welcome' ? 'top' : entry.target.id;
            navLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
        }
    });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(function (section) {
    navObserver.observe(section);
});

// 2. Fade and slide elements in as they scroll into view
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

// 3. Back-to-top button: show it after scrolling down, glide to the top when clicked
var topButton = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
    topButton.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

topButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});
