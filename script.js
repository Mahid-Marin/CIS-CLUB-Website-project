// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add active class to current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// Form validation helper functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9+\-\s()]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Animation on scroll (simple fade-in)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.card, .team-member, .event-card, .resource-item, .benefit-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ============================================
// GALLERY PAGE - Gallery Filter and Carousel
// ============================================

// Gallery images organized by category and year
const galleryImages = [
    // AI Fest 2025
    { src: 'gallery/himutshob/aifest/aifest1.jpg', alt: 'AI Fest 2025', category: 'ai-fest', year: '2025' },
    { src: 'gallery/himutshob/aifest/aifest2.jpg', alt: 'AI Fest 2025', category: 'ai-fest', year: '2025' },
    { src: 'gallery/himutshob/aifest/aifest3.jpg', alt: 'AI Fest 2025', category: 'ai-fest', year: '2025' },
    
    // Fun With Code 2025
    { src: 'funwithcodepic/funwithcode1.JPG', alt: 'Fun With Code 2025', category: 'fun-with-code', year: '2025' },
    { src: 'funwithcodepic/funwithcode2.JPG', alt: 'Fun With Code 2025', category: 'fun-with-code', year: '2025' },
    { src: 'funwithcodepic/funwithcode3.JPG', alt: 'Fun With Code 2025', category: 'fun-with-code', year: '2025' },
    { src: 'funwithcodepic/funwithcode4.JPG', alt: 'Fun With Code 2025', category: 'fun-with-code', year: '2025' },
    
    // Fun With Code 2024
    { src: 'https://via.placeholder.com/400x400?text=Fun+With+Code+2024+1', alt: 'Fun With Code 2024', category: 'fun-with-code', year: '2024' },
    { src: 'https://via.placeholder.com/400x400?text=Fun+With+Code+2024+2', alt: 'Fun With Code 2024', category: 'fun-with-code', year: '2024' },
    
    // CIS Sports Carnival 2025
    { src: 'gallery/himutshob/sports/sports1.jpg', alt: 'CIS Sports Carnival 2025', category: 'sports-carnival', year: '2025' },
    { src: 'gallery/himutshob/sports/sports2.jpg', alt: 'CIS Sports Carnival 2025', category: 'sports-carnival', year: '2025' },
    { src: 'gallery/himutshob/sports/sports3.jpg', alt: 'CIS Sports Carnival 2025', category: 'sports-carnival', year: '2025' },
    
    // CIS Sports Carnival 2024
    { src: 'https://via.placeholder.com/400x400?text=Sports+Carnival+2024+1', alt: 'CIS Sports Carnival 2024', category: 'sports-carnival', year: '2024' },
    { src: 'https://via.placeholder.com/400x400?text=Sports+Carnival+2024+2', alt: 'CIS Sports Carnival 2024', category: 'sports-carnival', year: '2024' },
    
    // Him Utshob 2024
    { src: 'gallery/himutshob/himutshob1.jpg', alt: 'Him Utshob 2024', category: 'him-utshob', year: '2024' },
    { src: 'gallery/himutshob/himutshob2.jpg', alt: 'Him Utshob 2024', category: 'him-utshob', year: '2024' },
    { src: 'gallery/himutshob/himutshob3.jpg', alt: 'Him Utshob 2024', category: 'him-utshob', year: '2024' },
    
    // Him Utshob 2023
    { src: 'https://via.placeholder.com/400x400?text=Him+Utshob+2023+1', alt: 'Him Utshob 2023', category: 'him-utshob', year: '2023' },
    { src: 'https://via.placeholder.com/400x400?text=Him+Utshob+2023+2', alt: 'Him Utshob 2023', category: 'him-utshob', year: '2023' },
    
    // Industry Visit (local images)
    { src: 'industryvisit/industryvisit1.jpg', alt: 'Industry Visit', category: 'industry-visit', year: '2025' },
    { src: 'industryvisit/industryvisit2.jpg', alt: 'Industry Visit', category: 'industry-visit', year: '2025' },
    { src: 'industryvisit/industryvisit3.jpg', alt: 'Industry Visit', category: 'industry-visit', year: '2025' }
];

let currentImageIndex = 0;
let currentCategory = 'all';
let currentYear = 'all';
let filteredImages = [];

// Filter images by category
function filterImages(category, year = 'all') {
    currentCategory = category;
    currentYear = year;
    currentImageIndex = 0;
    const categoryTitle = document.getElementById('categoryTitle');
    const galleryCarousel = document.getElementById('galleryCarousel');
    const galleryGrid = document.getElementById('galleryGrid');
    const yearFilter = document.getElementById('yearFilter');
    
    if (!galleryGrid) return; // Exit if not on gallery page
    
    if (category === 'all') {
        categoryTitle.style.display = 'none';
        galleryCarousel.style.display = 'none';
        yearFilter.style.display = 'none';
        galleryGrid.style.display = 'grid';
        renderAllEventsView();
    } else {
        // Filter by category first
        filteredImages = galleryImages.filter(img => img.category === category);
        
        // Then filter by year if specified
        if (year !== 'all') {
            filteredImages = filteredImages.filter(img => img.year === year);
        }
        
        // Set category title
        const categoryNames = {
            'ai-fest': 'AI Fest',
            'fun-with-code': 'Fun With Code',
            'sports-carnival': 'CIS Sports Carnival',
            'him-utshob': 'Him Utshob',
            'industry-visit': 'Industry Visit'
        };
        
        categoryTitle.textContent = categoryNames[category] || '';
        categoryTitle.style.display = 'block';
        
        // Show year filter buttons
        showYearFilters(category);
        
        // Reset year filter to "all" when switching categories
        currentYear = 'all';
        
        galleryCarousel.style.display = 'block';
        galleryGrid.style.display = 'none';
        renderCarousel();
    }
}

// Show year filter buttons for a category
function showYearFilters(category) {
    const yearFilter = document.getElementById('yearFilter');
    if (!yearFilter) return;
    
    const categoryImages = galleryImages.filter(img => img.category === category);
    
    // Get unique years for this category
    const years = [...new Set(categoryImages.map(img => img.year))].sort().reverse();
    
    yearFilter.innerHTML = '<button class="filter-btn active" data-year="all">All Years</button>';
    
    years.forEach(year => {
        const yearBtn = document.createElement('button');
        yearBtn.className = 'filter-btn';
        yearBtn.textContent = year;
        yearBtn.dataset.year = year;
        yearBtn.addEventListener('click', () => {
            document.querySelectorAll('#yearFilter .filter-btn').forEach(b => b.classList.remove('active'));
            yearBtn.classList.add('active');
            filterImages(currentCategory, year);
        });
        yearFilter.appendChild(yearBtn);
    });
    
    yearFilter.style.display = 'flex';
}

// Render All Events view (shows segments with one image each)
function renderAllEventsView() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    galleryGrid.style.display = 'grid';
    galleryGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
    galleryGrid.style.gap = '2rem';
    galleryGrid.style.marginTop = '2rem';

    const categories = [
        { id: 'ai-fest', name: 'AI Fest' },
        { id: 'fun-with-code', name: 'Fun With Code' },
        { id: 'sports-carnival', name: 'CIS Sports Carnival' },
        { id: 'him-utshob', name: 'Him Utshob' },
        { id: 'industry-visit', name: 'Industry Visit' }
    ];

    categories.forEach(category => {
        const categoryImages = galleryImages.filter(img => img.category === category.id);
        if (categoryImages.length > 0) {
            // Create segment container
            const segmentContainer = document.createElement('div');
            segmentContainer.style.textAlign = 'center';
            segmentContainer.style.background = 'white';
            segmentContainer.style.padding = '1.5rem';
            segmentContainer.style.borderRadius = '12px';
            segmentContainer.style.boxShadow = 'var(--shadow)';
            segmentContainer.style.transition = 'transform 0.3s, box-shadow 0.3s';
            
            // Hover effect
            segmentContainer.addEventListener('mouseenter', () => {
                segmentContainer.style.transform = 'translateY(-5px)';
                segmentContainer.style.boxShadow = 'var(--shadow-lg)';
            });
            segmentContainer.addEventListener('mouseleave', () => {
                segmentContainer.style.transform = 'translateY(0)';
                segmentContainer.style.boxShadow = 'var(--shadow)';
            });
            
            // Segment title
            const segmentTitle = document.createElement('h3');
            segmentTitle.textContent = category.name;
            segmentTitle.style.fontSize = '1.25rem';
            segmentTitle.style.marginBottom = '1rem';
            segmentTitle.style.color = 'var(--text-dark)';
            segmentTitle.style.borderBottom = '3px solid var(--primary-color)';
            segmentTitle.style.paddingBottom = '0.75rem';
            segmentTitle.style.display = 'inline-block';
            
            // Segment image (first image from category)
            const segmentImage = document.createElement('div');
            segmentImage.className = 'gallery-item';
            segmentImage.style.width = '100%';
            segmentImage.style.margin = '0 auto';
            segmentImage.style.cursor = 'pointer';
            segmentImage.style.aspectRatio = '1';
            segmentImage.style.overflow = 'hidden';
            segmentImage.style.borderRadius = '8px';
            segmentImage.innerHTML = `<img src="${categoryImages[0].src}" alt="${category.name}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s;">`;
            
            // Image hover effect
            segmentImage.addEventListener('mouseenter', function() {
                this.querySelector('img').style.transform = 'scale(1.05)';
            });
            segmentImage.addEventListener('mouseleave', function() {
                this.querySelector('img').style.transform = 'scale(1)';
            });
            
            // Click handler to navigate to segment
            segmentImage.addEventListener('click', () => {
                // Update filter button
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                const targetBtn = document.querySelector(`[data-category="${category.id}"]`);
                if (targetBtn) {
                    targetBtn.classList.add('active');
                    filterImages(category.id);
                }
            });
            
            segmentContainer.appendChild(segmentTitle);
            segmentContainer.appendChild(segmentImage);
            galleryGrid.appendChild(segmentContainer);
        }
    });
}

// Render carousel (for individual segments)
function renderCarousel() {
    if (filteredImages.length === 0) return;
    
    const carouselImage = document.getElementById('carouselImage');
    const carouselCounter = document.getElementById('carouselCounter');
    
    if (!carouselImage) return;
    
    updateCarouselImage();
    
    // Update counter
    carouselCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;
}

// Update carousel image
function updateCarouselImage() {
    if (filteredImages.length === 0) return;
    
    const carouselImage = document.getElementById('carouselImage');
    const carouselCounter = document.getElementById('carouselCounter');
    
    if (!carouselImage) return;
    
    carouselImage.src = filteredImages[currentImageIndex].src;
    carouselImage.alt = filteredImages[currentImageIndex].alt;
    carouselCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;
}

// Navigate carousel
function showNextCarouselImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateCarouselImage();
}

function showPrevCarouselImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateCarouselImage();
}

// Open lightbox from carousel
function openLightboxFromCarousel() {
    const modal = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImage');
    if (!modal) return;
    img.src = filteredImages[currentImageIndex].src;
    img.alt = filteredImages[currentImageIndex].alt;
    modal.classList.add('active');
}

// Open lightbox
function openLightbox(index) {
    currentImageIndex = index;
    const modal = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImage');
    if (!modal) return;
    img.src = filteredImages[index].src;
    img.alt = filteredImages[index].alt;
    modal.classList.add('active');
}

// Close lightbox
function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (modal) modal.classList.remove('active');
}

// Navigate images within current filter
function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    document.getElementById('lightboxImage').src = filteredImages[currentImageIndex].src;
    document.getElementById('lightboxImage').alt = filteredImages[currentImageIndex].alt;
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    document.getElementById('lightboxImage').src = filteredImages[currentImageIndex].src;
    document.getElementById('lightboxImage').alt = filteredImages[currentImageIndex].alt;
}

// Initialize gallery page
document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return; // Not on gallery page
    
    // Initialize with all images
    filterImages('all');

    // Main filter buttons (category buttons)
    document.querySelectorAll('.events-filter:first-of-type .filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.dataset.category) {
                document.querySelectorAll('.events-filter:first-of-type .filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filterImages(btn.dataset.category);
            }
        });
    });

    // Carousel navigation
    const carouselNext = document.getElementById('carouselNext');
    const carouselPrev = document.getElementById('carouselPrev');
    if (carouselNext) carouselNext.addEventListener('click', showNextCarouselImage);
    if (carouselPrev) carouselPrev.addEventListener('click', showPrevCarouselImage);
    
    // Make carousel image clickable
    const carouselImage = document.getElementById('carouselImage');
    if (carouselImage) carouselImage.addEventListener('click', openLightboxFromCarousel);

    // Lightbox controls
    const closeLightboxBtn = document.getElementById('closeLightbox');
    const nextImageBtn = document.getElementById('nextImage');
    const prevImageBtn = document.getElementById('prevImage');
    if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
    if (nextImageBtn) nextImageBtn.addEventListener('click', showNextImage);
    if (prevImageBtn) prevImageBtn.addEventListener('click', showPrevImage);

    // Close on background click
    const lightboxModal = document.getElementById('lightboxModal');
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target.id === 'lightboxModal') {
                closeLightbox();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('lightboxModal');
        if (modal && modal.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });
});

// ============================================
// EVENTS PAGE - Events Filter
// ============================================

// Events data
const events = [
    {
        id: 1,
        title: "AI Fest",
        category: "talk",
        date: "March 15, 2025",
        time: "9:00 AM - 5:00 PM",
        location: "DIU Main Auditorium",
        image: "event/image.png",
        description: "Join us for our annual AI Fest featuring keynote speakers from leading tech companies, hands-on workshops on AI and machine learning, and networking opportunities with industry professionals.",
        details: "This comprehensive event includes sessions on AI/ML, neural networks, deep learning, and real-world AI applications. Network with industry leaders and fellow students."
    },
    {
        id: 2,
        title: "Fun With Code",
        category: "workshop",
        date: "March 22, 2025",
        time: "2:00 PM - 5:00 PM",
        location: "Computer Lab 301",
        image: "event/funwithcode.jpg",
        description: "Learn modern programming techniques in a fun and engaging environment. Perfect for beginners and intermediate developers.",
        details: "Hands-on workshop covering web development, mobile apps, and creative coding projects. Bring your laptop and creativity!"
    },
    {
        id: 3,
        title: "Him Utshob",
        category: "competition",
        date: "April 5, 2025",
        time: "10:00 AM - 4:00 PM",
        location: "DIU Campus",
        image: "event/himutshobb.jpg",
        description: "Celebrate our annual tech festival with exciting competitions, workshops, and cultural performances.",
        details: "Multiple categories including programming, gaming, and innovation challenges. Prizes, certificates, and recognition for all participants."
    },
    {
        id: 4,
        title: "Sports Carnival",
        category: "talk",
        date: "April 12, 2025",
        time: "3:00 PM - 5:00 PM",
        location: "Sports Ground",
        image: "event/sports.jpg",
        description: "Join us for the CIS Club Sports Carnival featuring team competitions, friendly matches, and networking.",
        details: "Participate in various sports events, meet fellow club members, and enjoy refreshments. Great opportunity for team building and camaraderie."
    },
    {
        id: 5,
        title: "PromptX",
        category: "hackathon",
        date: "April 20-21, 2025",
        time: "9:00 AM - 9:00 AM",
        location: "DIU Innovation Lab",
        image: "event/promptx.jpeg",
        description: "Build innovative solutions powered by AI and prompting techniques in 24 hours! Form teams and create something amazing.",
        details: "Team-based hackathon focusing on AI prompt engineering, creative applications, and innovative solutions. Mentors available throughout. Prizes for top teams."
    },
    {
        id: 6,
        title: "Project Showcasing",
        category: "workshop",
        date: "May 3, 2025",
        time: "2:00 PM - 6:00 PM",
        location: "DIU Auditorium",
        image: "event/project.webp",
        description: "Showcase your projects and get valuable feedback from experts and peers. A platform to celebrate your coding achievements.",
        details: "Present your work, learn from others' projects, and get mentorship from experienced developers. Great networking opportunity."
    },
    {
        id: 7,
        title: "Workshop Series",
        category: "workshop",
        date: "May 10, 2025",
        time: "1:00 PM - 5:00 PM",
        location: "Computer Lab 301",
        image: "event/workshop.jpg",
        description: "Comprehensive workshops covering latest technologies and development practices.",
        details: "Learn cutting-edge technologies through hands-on sessions led by industry experts. Suitable for all skill levels."
    },
    {
        id: 8,
        title: "Tech Talk",
        category: "talk",
        date: "May 17, 2025",
        time: "3:00 PM - 5:00 PM",
        location: "Seminar Hall",
        image: "event/techtalk.jpg",
        description: "Join industry experts for an insightful tech talk on the latest innovations and trends in technology.",
        details: "Listen to experienced professionals share their insights on emerging technologies, career opportunities, and industry best practices. Q&A session included."
    }
];

// Initialize events
function initEvents() {
    const eventsGrid = document.getElementById('eventsGrid');
    if (!eventsGrid) return; // Not on events page
    
    eventsGrid.innerHTML = '';

    events.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        eventCard.dataset.category = event.category;
        eventCard.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="event-card-content">
                <h3>${event.title}</h3>
                <p class="event-date">📅 ${event.date} | 🕐 ${event.time}</p>
            </div>
        `;
        eventCard.addEventListener('click', () => showEventDetail(event));
        eventsGrid.appendChild(eventCard);
    });
}

// Show event detail
function showEventDetail(event) {
    const modal = document.getElementById('eventModal');
    const content = document.getElementById('eventDetailContent');
    if (!modal) return;
    
    content.innerHTML = `
        <h2>${event.title}</h2>
        <div class="event-meta" style="margin: 1.5rem 0;">
            <span>📅 ${event.date}</span>
            <span>🕐 ${event.time}</span>
            <span>📍 ${event.location}</span>
        </div>
        <img src="${event.image}" alt="${event.title}" style="width: 100%; border-radius: 8px; margin: 1.5rem 0;">
        <p style="margin: 1rem 0; font-size: 1.125rem;">${event.description}</p>
        <h3 style="margin-top: 2rem; margin-bottom: 1rem;">Event Details</h3>
        <p style="color: var(--text-light);">${event.details}</p>
        <div style="margin-top: 2rem;">
            <a href="members.html" class="btn btn-primary">Register Now</a>
        </div>
    `;
    modal.classList.add('active');
}

// Filter events
function filterEvents(category) {
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Initialize events page
document.addEventListener('DOMContentLoaded', () => {
    const eventsGrid = document.getElementById('eventsGrid');
    if (!eventsGrid) return; // Not on events page
    
    initEvents();

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterEvents(btn.dataset.category);
        });
    });

    // Close modal
    const closeEventModalBtn = document.getElementById('closeEventModal');
    const eventModal = document.getElementById('eventModal');
    if (closeEventModalBtn) {
        closeEventModalBtn.addEventListener('click', () => {
            eventModal.classList.remove('active');
        });
    }

    if (eventModal) {
        eventModal.addEventListener('click', (e) => {
            if (e.target.id === 'eventModal') {
                eventModal.classList.remove('active');
            }
        });
    }
});

// ============================================
// MEMBERS PAGE - Join Form Validation
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const joinForm = document.getElementById('joinForm');
    if (!joinForm) return; // Not on members page
    
    joinForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const form = this;

        // Reset all error states
        form.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error', 'success');
        });

        // Validate Full Name
        const fullName = document.getElementById('fullName').value.trim();
        if (fullName.length < 3) {
            showError('fullName', 'Name must be at least 3 characters');
            isValid = false;
        }

        // Validate Student ID
        const studentId = document.getElementById('studentId').value.trim();
        if (studentId.length < 5) {
            showError('studentId', 'Please enter a valid student ID');
            isValid = false;
        }

        // Validate Email
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }

        // Validate Phone
        const phone = document.getElementById('phone').value.trim();
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(phone) || phone.length < 10) {
            showError('phone', 'Please enter a valid phone number');
            isValid = false;
        }

        // Validate Department
        const department = document.getElementById('department').value;
        if (!department) {
            showError('department', 'Please select your department');
            isValid = false;
        }

        // Validate Year
        const year = document.getElementById('year').value;
        if (!year) {
            showError('year', 'Please select your year of study');
            isValid = false;
        }

        // Validate Agreement
        const agree = document.getElementById('agree').checked;
        if (!agree) {
            const agreeGroup = document.getElementById('agree').closest('.form-group');
            agreeGroup.classList.add('error');
            isValid = false;
        }

        if (isValid) {
            // Show success message
            alert('Thank you for your application! We will contact you soon.');
            form.reset();
        }
    });

    // Real-time validation for join form
    document.querySelectorAll('#joinForm input, #joinForm select').forEach(field => {
        field.addEventListener('blur', function() {
            validateJoinField(this);
        });
    });
});

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('error');
    const errorSpan = formGroup.querySelector('.error');
    if (errorSpan) {
        errorSpan.textContent = message;
    }
}

function validateJoinField(field) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error', 'success');

    if (field.hasAttribute('required') && !field.value.trim()) {
        formGroup.classList.add('error');
        return false;
    }

    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            formGroup.classList.add('error');
            return false;
        }
    }

    if (field.id === 'phone' && field.value) {
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(field.value) || field.value.length < 10) {
            formGroup.classList.add('error');
            return false;
        }
    }

    if (field.value.trim()) {
        formGroup.classList.add('success');
    }
    return true;
}

// ============================================
// CONTACT PAGE - Contact Form Validation
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return; // Not on contact page
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;

        // Reset all error states
        this.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error', 'success');
        });

        // Validate Name
        const name = document.getElementById('contactName').value.trim();
        if (name.length < 2) {
            showContactError('contactName', 'Name must be at least 2 characters');
            isValid = false;
        }

        // Validate Email
        const email = document.getElementById('contactEmail').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showContactError('contactEmail', 'Please enter a valid email address');
            isValid = false;
        }

        // Validate Subject
        const subject = document.getElementById('contactSubject').value.trim();
        if (subject.length < 3) {
            showContactError('contactSubject', 'Subject must be at least 3 characters');
            isValid = false;
        }

        // Validate Message
        const message = document.getElementById('contactMessage').value.trim();
        if (message.length < 10) {
            showContactError('contactMessage', 'Message must be at least 10 characters');
            isValid = false;
        }

        if (isValid) {
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        }
    });

    // Real-time validation for contact form
    document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(field => {
        field.addEventListener('blur', function() {
            validateContactField(this);
        });
    });
});

function showContactError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('error');
    const errorSpan = formGroup.querySelector('.error');
    if (errorSpan) {
        errorSpan.textContent = message;
    }
}

function validateContactField(field) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error', 'success');

    if (field.hasAttribute('required') && !field.value.trim()) {
        formGroup.classList.add('error');
        return false;
    }

    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            formGroup.classList.add('error');
            return false;
        }
    }

    if (field.id === 'contactMessage' && field.value) {
        if (field.value.trim().length < 10) {
            formGroup.classList.add('error');
            return false;
        }
    }

    if (field.value.trim()) {
        formGroup.classList.add('success');
    }
    return true;
}

