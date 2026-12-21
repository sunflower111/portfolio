// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Filter System for 3D Art Page with Sliding Highlight
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const filterContainer = document.querySelector('.filter-container');

// Create the sliding highlight element
if (filterContainer && filterButtons.length > 0) {
    const highlight = document.createElement('div');
    highlight.className = 'filter-highlight';
    filterContainer.appendChild(highlight);

    // Function to move highlight to active button
    function moveHighlight(button) {
    const containerRect = filterContainer.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    // Calculate relative position accounting for container padding
    const containerPadding = 8; // 0.5rem = 8px
    // clientLeft = the container's border width; the highlight is positioned
    // inside the border, so subtract it to keep the gaps even on both sides
    const left = buttonRect.left - containerRect.left - filterContainer.clientLeft;
    const width = buttonRect.width;
    
    highlight.style.width = `${width}px`;
    highlight.style.left = `${left}px`;
}

    // Initialize highlight position on first active button
    const activeButton = document.querySelector('.filter-btn.active') || filterButtons[0];
    activeButton.classList.add('active');
    moveHighlight(activeButton);

    // Update highlight position on window resize
    window.addEventListener('resize', () => {
        const currentActive = document.querySelector('.filter-btn.active');
        if (currentActive) {
            moveHighlight(currentActive);
        }
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            // Move highlight to clicked button
            moveHighlight(button);

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else if (category === filterValue) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
}

// Project Card Hover Effects - Video Play/Pause
const projectMediaElements = document.querySelectorAll('.project-media');

projectMediaElements.forEach(media => {
    const video = media.querySelector('video');
    
    if (video) {
        media.addEventListener('mouseenter', () => {
            video.play();
        });

        media.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    }
});

// Lightbox for Illustration Page with Navigation
const masonryItems = document.querySelectorAll('.masonry-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
const imageArray = Array.from(masonryItems);

function openLightbox(index) {
    currentImageIndex = index;
    lightbox.style.display = 'flex';
    lightboxImg.src = imageArray[currentImageIndex].src;
    lightboxImg.alt = imageArray[currentImageIndex].alt;
}

function closeLightbox() {
    lightbox.style.display = 'none';
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % imageArray.length;
    lightboxImg.src = imageArray[currentImageIndex].src;
    lightboxImg.alt = imageArray[currentImageIndex].alt;
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + imageArray.length) % imageArray.length;
    lightboxImg.src = imageArray[currentImageIndex].src;
    lightboxImg.alt = imageArray[currentImageIndex].alt;
}

// Click on masonry item to open lightbox
masonryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        openLightbox(index);
    });
});

// Close button
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

// Navigation arrows
if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
}

// Click outside image to close
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.style.display === 'flex') {
        if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    }
});

// Carousel for Project Pages
const carouselTrack = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (carouselTrack && prevBtn && nextBtn) {
    const slides = Array.from(carouselTrack.children);
    let currentIndex = 0;
    const slidesToShow = window.innerWidth <= 768 ? 1 : 5;
    const slideWidth = carouselTrack.querySelector('.carousel-slide').offsetWidth + 16; // including margin

    // Set initial position
    carouselTrack.style.transform = `translateX(0px)`;

    nextBtn.addEventListener('click', () => {
        if (currentIndex < slides.length - slidesToShow) {
            currentIndex++;
            const moveAmount = slideWidth * currentIndex;
            carouselTrack.style.transform = `translateX(-${moveAmount}px)`;
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            const moveAmount = slideWidth * currentIndex;
            carouselTrack.style.transform = `translateX(-${moveAmount}px)`;
        }
    });

    // Update carousel on window resize
    window.addEventListener('resize', () => {
        const newSlidesToShow = window.innerWidth <= 768 ? 1 : 5;
        if (newSlidesToShow !== slidesToShow) {
            currentIndex = 0;
            carouselTrack.style.transform = `translateX(0px)`;
        }
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards and masonry items
document.querySelectorAll('.project-card, .masonry-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Main Project Carousel with Sliding Effect
const mainCarouselTrack = document.getElementById('main-carousel-track');
const mainPrevBtn = document.querySelector('.main-prev-btn');
const mainNextBtn = document.querySelector('.main-next-btn');
const carouselCounter = document.getElementById('carousel-counter');

if (mainCarouselTrack && mainPrevBtn && mainNextBtn) {
    const slides = mainCarouselTrack.querySelectorAll('.main-carousel-slide');
    let currentMainIndex = 0;
    const totalSlides = slides.length;
    
    function updateCarousel() {
        const slideWidth = slides[0].offsetWidth;
        mainCarouselTrack.style.transform = `translateX(-${currentMainIndex * slideWidth}px)`;
        
        // Update counter if it exists
        if (carouselCounter) {
            carouselCounter.textContent = `${currentMainIndex + 1} / ${totalSlides}`;
        }
    }
    
    mainNextBtn.addEventListener('click', () => {
        if (currentMainIndex < totalSlides - 1) {
            currentMainIndex++;
        } else {
            currentMainIndex = 0; // Loop back to first
        }
        updateCarousel();
    });
    
    mainPrevBtn.addEventListener('click', () => {
        if (currentMainIndex > 0) {
            currentMainIndex--;
        } else {
            currentMainIndex = totalSlides - 1; // Loop to last
        }
        updateCarousel();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (mainCarouselTrack) {
            if (e.key === 'ArrowRight') {
                if (currentMainIndex < totalSlides - 1) {
                    currentMainIndex++;
                } else {
                    currentMainIndex = 0;
                }
                updateCarousel();
            } else if (e.key === 'ArrowLeft') {
                if (currentMainIndex > 0) {
                    currentMainIndex--;
                } else {
                    currentMainIndex = totalSlides - 1;
                }
                updateCarousel();
            }
        }
    });
    
    // Update on window resize to maintain proper positioning
    window.addEventListener('resize', updateCarousel);
    
    // Initialize
    updateCarousel();
}

// Second Carousel
const secondCarouselTrack = document.getElementById('second-carousel-track');
const secondPrevBtn = document.querySelector('.second-prev-btn');
const secondNextBtn = document.querySelector('.second-next-btn');
const secondCarouselCounter = document.getElementById('second-carousel-counter');

if (secondCarouselTrack && secondPrevBtn && secondNextBtn) {
    const secondSlides = secondCarouselTrack.querySelectorAll('.main-carousel-slide');
    let currentSecondIndex = 0;
    const totalSecondSlides = secondSlides.length;
    
    function updateSecondCarousel() {
        const slideWidth = secondSlides[0].offsetWidth;
        secondCarouselTrack.style.transform = `translateX(-${currentSecondIndex * slideWidth}px)`;
        
        if (secondCarouselCounter) {
            secondCarouselCounter.textContent = `${currentSecondIndex + 1} / ${totalSecondSlides}`;
        }
    }
    
    secondNextBtn.addEventListener('click', () => {
        if (currentSecondIndex < totalSecondSlides - 1) {
            currentSecondIndex++;
        } else {
            currentSecondIndex = 0;
        }
        updateSecondCarousel();
    });
    
    secondPrevBtn.addEventListener('click', () => {
        if (currentSecondIndex > 0) {
            currentSecondIndex--;
        } else {
            currentSecondIndex = totalSecondSlides - 1;
        }
        updateSecondCarousel();
    });
    
    window.addEventListener('resize', updateSecondCarousel);
    
    updateSecondCarousel();
}

// Scroll Indicator - Fade on Scroll
const scrollIndicator = document.querySelector('.scroll-indicator');

if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            scrollIndicator.classList.add('hidden');
        } else {
            scrollIndicator.classList.remove('hidden');
        }
    });

    // Optional: Smooth scroll when clicked
    scrollIndicator.addEventListener('click', () => {
        window.scrollBy({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
}


