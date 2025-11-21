const footer = document.querySelector('.animated-footer');

function showFooter() {
    const footerPosition = footer.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;

    if (footerPosition < screenPosition - 50) {
        footer.classList.add('active');
    }
}

window.addEventListener('scroll', showFooter);

window.addEventListener('load', showFooter);

