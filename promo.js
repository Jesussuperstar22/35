window.addEventListener('load', function() {
    setBodyLoaded();
});

function setBodyLoaded() {
    var body = document.getElementsByTagName('body')[0];
    body.classList.add('loaded');
}
const mobileMenuButton = document.querySelector('.mobile-menu');
const mobileNav = document.getElementById('mobileNav');
const closeMobileNav = document.getElementById('closeMobileNav');

mobileMenuButton.addEventListener('click', () => {
    mobileNav.classList.add('active');
});

closeMobileNav.addEventListener('click', () => {
    mobileNav.classList.remove('active');
});

mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });
});