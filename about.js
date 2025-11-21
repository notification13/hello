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


// animation

const fadeElems = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  fadeElems.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if(pos < window.innerHeight - 50){
      el.classList.add('active');
    }
  });
});
