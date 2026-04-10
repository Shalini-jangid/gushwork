document.addEventListener('DOMContentLoaded', () => {

    /* --- Sticky Header Logic --- */
    const stickyHeader = document.getElementById('sticky-header');
    const sentinel = document.getElementById('fold-sentinel');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // When user scroll past the sentinel at the bottom of the hero, show the sticky nav
            // The logic: if the sentinel is crossing the viewport and going UP (top < 0) it means we scrolled past first fold.
            if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
                stickyHeader.classList.add('visible');
            } else {
                stickyHeader.classList.remove('visible');
            }
        });
    }, { rootMargin: '0px', threshold: 0 });

    if(sentinel) observer.observe(sentinel);

    // Fallback scroll listener to ensure robustness (Scalability and simplicity requirement)
    window.addEventListener('scroll', () => {
        if (!sentinel) { // only if observer target is somehow missing
            if(window.scrollY > window.innerHeight - 80) {
                 stickyHeader.classList.add('visible');
            } else {
                 stickyHeader.classList.remove('visible');
            }
        }
    });

    /* --- Carousel Logic --- */
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('carousel-next');
    const prevButton = document.getElementById('carousel-prev');
    const dotsNav = document.getElementById('carousel-nav');
    
    // Dynamically create navigation dots based on number of slides
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.dataset.index = index;
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dotsNav.appendChild(dot);
    });
    
    const dots = Array.from(dotsNav.children);
    let currentIndex = 0;

    const updateCarousel = (index) => {
        // Move the track container
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // Update active class on dots
        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
        
        currentIndex = index;
    };

    nextButton.addEventListener('click', () => {
        let index = currentIndex + 1;
        if (index >= slides.length) index = 0; // wrap around
        updateCarousel(index);
    });

    prevButton.addEventListener('click', () => {
        let index = currentIndex - 1;
        if (index < 0) index = slides.length - 1; // wrap around
        updateCarousel(index);
    });

    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('button');
        if (!targetDot) return;
        const index = parseInt(targetDot.dataset.index);
        updateCarousel(index);
    });

    /* --- Image Zoom on Hover Logic --- */
    const zoomWrappers = document.querySelectorAll('.zoom-wrapper');

    zoomWrappers.forEach(wrapper => {
        const img = wrapper.querySelector('.zoom-image');
        
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            // Calculate cursor position inside the image container
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Map position to percentage representation
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;
            
            // Move origin to hover coordinates
            img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
            wrapper.classList.add('zoomed');
        });

        wrapper.addEventListener('mouseleave', () => {
            wrapper.classList.remove('zoomed');
            // Remove customized transform immediately but allow smooth out transition
            setTimeout(() => {
                if(!wrapper.classList.contains('zoomed')){
                    img.style.transformOrigin = `center center`;
                }
            }, 100); 
        });
    });
});
