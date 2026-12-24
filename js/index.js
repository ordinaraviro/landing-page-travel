const headerSection = document.querySelector('.header-section');

const leftArrow = document.querySelector('.scroller-arrow-left');
const rightArrow = document.querySelector('.scroller-arrow-right');
const radio1 = document.getElementById('radio1');
const radio2 = document.getElementById('radio2');
const radio3 = document.getElementById('radio3');

const headerLoginBtn = document.querySelector('.header-login-btn');
const loginPopupOverlay = document.querySelector('.login-popup-overlay');
const registerPopupOverlay = document.querySelector('.register-popup-overlay');
const registerLink = document.querySelector('.register-link');
const loginLink = document.querySelector('.login-link');

function toggleBurgerMenu() {
    const headerMenu = document.querySelector('.burger-menu');
    headerMenu.classList.toggle('hide');
}

headerSection.addEventListener('click', (event) => {
    if (event.target.classList.contains('header-burger') || event.target.classList.contains('burger-menu') || event.target.classList.contains('burger-close-btn') || event.target.closest('.header-burger') || event.target.closest('.burger-close-btn') || event.target.closest('.burger-menu-list-item')) {
        toggleBurgerMenu();
    }
});

leftArrow.addEventListener('click', () => {
    if(radio2.checked) {
        radio1.checked = true;
    };

    if(radio3.checked) {
        radio2.checked = true;
    };
});

rightArrow.addEventListener('click', () => {
    if(radio2.checked) {
        radio3.checked = true;
    };

    if(radio1.checked) {
        radio2.checked = true;
    };
});

headerLoginBtn.addEventListener('click', (event) => {
    loginPopupOverlay.classList.remove('hide');
});

loginPopupOverlay.addEventListener('click', (event) => {
    if (event.target.classList.contains('login-popup-overlay')) {
        loginPopupOverlay.classList.toggle('hide');
    }
});

registerPopupOverlay.addEventListener('click', (event) => {
    if (event.target.classList.contains('register-popup-overlay')) {
        registerPopupOverlay.classList.toggle('hide');
    }
});

registerLink.addEventListener('click', () => {
    loginPopupOverlay.classList.toggle('hide');
    registerPopupOverlay.classList.toggle('hide');
});

loginLink.addEventListener('click', () => {
    registerPopupOverlay.classList.toggle('hide');
    loginPopupOverlay.classList.toggle('hide');
});
