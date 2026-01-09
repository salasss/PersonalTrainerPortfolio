document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'rgba(15, 20, 25, 0.98)';
                navLinks.style.flexDirection = 'column';
                navLinks.style.padding = '2rem';
            }
        });
    }

    // --- Hero Animations ---
    const tl = gsap.timeline();

    tl.from('.hero__title .reveal-text', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
    })
        .from('.hero__subtitle', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.5')
        .from('.hero__cta', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.scroll-indicator', {
            opacity: 0,
            duration: 1
        }, '-=0.4');

    // --- Scroll Animations ---

    // Coach Bio
    gsap.from('.coach-bio__image-wrapper', {
        scrollTrigger: {
            trigger: '.coach-bio',
            start: 'top 80%',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.coach-bio__content > *', {
        scrollTrigger: {
            trigger: '.coach-bio',
            start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    });

    // Stats Counter Animation
    const stats = document.querySelectorAll('.stat__number');

    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));

        ScrollTrigger.create({
            trigger: stat,
            start: 'top 85%',
            once: true,
            onEnter: () => {
                gsap.to(stat, {
                    innerHTML: target,
                    duration: 2,
                    snap: { innerHTML: 1 },
                    ease: 'power1.out'
                });
            }
        });
    });

    // Transformations
    gsap.from('.transformation-card', {
        scrollTrigger: {
            trigger: '.transformations',
            start: 'top 75%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Programs
    gsap.from('.program-card', {
        scrollTrigger: {
            trigger: '.programs',
            start: 'top 75%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Process Steps
    gsap.from('.step', {
        scrollTrigger: {
            trigger: '.process',
            start: 'top 75%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Pricing Cards
    gsap.from('.pricing-card', {
        scrollTrigger: {
            trigger: '.pricing',
            start: 'top 75%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Blog Cards
    gsap.from('.blog-card', {
        scrollTrigger: {
            trigger: '.blog',
            start: 'top 75%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // --- Transformation Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.transformation-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            cards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    gsap.to(card, {
                        scale: 1,
                        opacity: 1,
                        display: 'block',
                        duration: 0.3
                    });
                } else {
                    gsap.to(card, {
                        scale: 0.8,
                        opacity: 0,
                        display: 'none',
                        duration: 0.3
                    });
                }
            });
        });
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });
    // --- Booking Mockup Logic ---
    const calendarDays = document.querySelectorAll('.calendar-grid span:not(.disabled):not(:first-child)'); // Exclude headers and disabled
    const timeSlots = document.querySelectorAll('.slot-btn');
    const bookingForm = document.querySelector('.mockup-form');
    const successMsg = document.querySelector('.mockup-success');
    const formElement = document.getElementById('booking-form');
    const selectedDateDisplay = document.getElementById('selected-date');
    const mockupBody = document.querySelector('.mockup-body');

    // Date Selection
    calendarDays.forEach(day => {
        day.addEventListener('click', () => {
            // Remove active class from all
            calendarDays.forEach(d => d.classList.remove('active'));
            const today = document.querySelector('.today');
            if (today) today.classList.remove('active');

            // Add active to clicked
            day.classList.add('active');

            // Update text
            const date = day.innerText;
            selectedDateDisplay.innerText = `${date} Jan`;

            // Reset slots and form
            timeSlots.forEach(s => s.classList.remove('selected'));
            bookingForm.style.display = 'none';

            // Animation for slots refresh
            gsap.from('.slots-grid', {
                opacity: 0,
                y: 10,
                duration: 0.3
            });
        });
    });

    // Time Slot Selection
    timeSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            // Remove selected from all
            timeSlots.forEach(s => s.classList.remove('selected'));

            // Add selected to clicked
            slot.classList.add('selected');

            // Show Form
            bookingForm.style.display = 'block';

            // Scroll to form
            bookingForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });

    // Form Submission
    if (formElement) {
        formElement.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simulate processing
            const btn = formElement.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Traitement...';
            btn.disabled = true;

            setTimeout(() => {
                // Hide body and form
                mockupBody.style.display = 'none';
                bookingForm.style.display = 'none';
                document.querySelector('.mockup-header').style.display = 'none';

                // Show success
                successMsg.style.display = 'block';
            }, 1500);
        });
    }
});

