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



// --------------------animations-(fade-in)---------------------------------
const animatedItems = document.querySelectorAll(
    '.fade-section, .slide-left, .slide-right, .slide-up, .grow-in, .up-reveal, .zoom-in, .zoom-out'
);

function revealOnScroll() {
    animatedItems.forEach(item => {
        const position = item.getBoundingClientRect().top;
        if (position < window.innerHeight - 350) {
            item.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
///////////////////////////////////////////////////////////////-------------------/////////////////////////////////////