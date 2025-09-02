document.addEventListener("DOMContentLoaded", function () {
    let glide;

    function getPerView() {
        const width = window.innerWidth;
        if (width < 660) return 2;
        if (width < 900) return 3;
        return 5;
    }

    function initializeGlide() {
        if (glide) {
            glide.destroy();
        }

        glide = new Glide('.glide', {
            type: 'carousel',
            startAt: 0,
            perView: getPerView(),
            autoplay: 2000,
            animationDuration: 800
        });

        glide.on('run.after', () => {
            const closestSlide = findClosestSlide();
            if (closestSlide) {
                const displayImage = document.getElementById("glide-popup");
                if (displayImage) {
                    console.log("Updating Image:", closestSlide.src);
                    displayImage.src = closestSlide.src;
                }
            }
        });

        glide.mount();
    }

    function findClosestSlide() {
        const slides = document.querySelectorAll('.glide__slide');
        const glideTrack = document.querySelector('.glide__track');
        const trackRect = glideTrack.getBoundingClientRect();
        const centerX = trackRect.left + trackRect.width / 2;

        let closestSlide = null;
        let minDistance = Infinity;

        slides.forEach(slide => {
            const slideRect = slide.getBoundingClientRect();
            const slideCenterX = slideRect.left + slideRect.width / 2;
            const distance = Math.abs(centerX - slideCenterX);

            if (distance < minDistance) {
                minDistance = distance;
                closestSlide = slide;
            }
        });

        return closestSlide;
    }

    // Debounce resize to avoid excessive calls
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            initializeGlide();
        }, 300);
    });

    // Initial setup
    initializeGlide();
});