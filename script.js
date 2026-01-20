document.addEventListener('DOMContentLoaded', () => {
    
    const mobileBtn = document.getElementById('mobile-trigger'); 
    const navMenu = document.getElementById('primary-nav-menu'); 

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active'); 
        });
    }

    var swiper = new Swiper(".reviews-carousel-container", {
        slidesPerView: 1, 
        spaceBetween: 30, 
        loop: true,
        centeredSlides: true,
        navigation: {
            nextEl: ".reviews-nav-next", 
            prevEl: ".reviews-nav-prev",
        },
        pagination: {
            el: ".reviews-pagination",
            clickable: true,
        },
        breakpoints: {
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 3, 
            },
        },
    });

});