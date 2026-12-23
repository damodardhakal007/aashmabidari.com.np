let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menu && navbar) {
    menu.onclick = () => {
        menu.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };

    window.onscroll = () => {
        menu.classList.remove('bx-x');
        navbar.classList.remove('active');
    };
}

const typedTarget = document.querySelector('.multiple-text');
if (typedTarget && typeof Typed !== 'undefined') {
    new Typed(typedTarget, {
        strings: ['Student', 'Entrepreneur', 'Motivator'],
        typeSpeed: 80,
        backSpeed: 80,
        backDelay: 1200,
        loop: true,
    });
}
