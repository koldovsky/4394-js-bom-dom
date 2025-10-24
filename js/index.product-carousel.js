const slides = [
    '<div><img class="product-carousel__image" src="img/baby-yoda.svg" alt="Baby Yoda"></div>',
    '<div><img class="product-carousel__image" src="img/banana.svg" alt="Banana"></div>',
    '<div><img class="product-carousel__image" src="img/girl.svg" alt="Girl"></div>',
    '<div><img class="product-carousel__image" src="img/viking.svg" alt="Viking"></div>'
];

let currentSlide = 0;

function renderCarousel() {
    const carouselItemsContainer = document.querySelector('.product-carousel__items');
    carouselItemsContainer.innerHTML = slides[currentSlide];
    if (window.matchMedia("(min-width: 640px)").matches) {
        const secondSlideIndex = (currentSlide + 1) % slides.length;
        carouselItemsContainer.innerHTML += slides[secondSlideIndex];
        if (window.matchMedia("(min-width: 1024px)").matches) {
            const thirdSlideIndex = (currentSlide + 2) % slides.length;
            carouselItemsContainer.innerHTML += slides[thirdSlideIndex];
        }
    }
}

function showNextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    renderCarousel();
}

function showPrevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderCarousel();
}

// setInterval(showNextSlide, 3000);
renderCarousel();

const nextBtn = document.querySelector('.product-carousel__control--next');

nextBtn.addEventListener('click', showNextSlide)

const prevBtn = document.querySelector('.product-carousel__control--prev');
prevBtn.addEventListener('click', showPrevSlide);

window.addEventListener('resize', renderCarousel);