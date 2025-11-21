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

// ------------------------------------------------------------------


document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".animate");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    items.forEach(item => observer.observe(item));
});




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
// -----------------------------------------------------------------------------

// ---------------------------typewriter---------------------------------------------------------


const typewriterItems = document.querySelectorAll('.typewriter-js');

function typewriterOnScroll() {
    typewriterItems.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.8; // 80% of viewport height

        // Check if element is in viewport and hasn't been typed yet
        if(position < triggerPoint && !el.classList.contains('typed')) {
            el.classList.add('typed'); // prevent typing again
            const text = el.getAttribute('data-text');
            let i = 0;

            function type() {
                if(i < text.length){
                    el.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, 100); // typing speed
                }
            }
            type();
        }
    });
}

window.addEventListener('scroll', typewriterOnScroll);
window.addEventListener('load', typewriterOnScroll); 
