// Main JavaScript for Advertising Platform
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initializeNavigation();
    initializeSearch();
    initializeProducts();
    initializeTestimonials();
    initializeContactForm();
    initializeModal();
    initializeAnimations();
}

// Navigation
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                
                // Scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        
        navLinks.forEach(link => {
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const sectionTop = targetSection.offsetTop - 100;
                const sectionBottom = sectionTop + targetSection.offsetHeight;
                
                if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });

    // Advertise button
    document.getElementById('advertiseBtn').addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Get Started button
    document.getElementById('getStartedBtn').addEventListener('click', () => {
        document.getElementById('services').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Watch Demo button
    document.getElementById('watchDemoBtn').addEventListener('click', () => {
        alert('Demo video would play here in a real implementation.');
    });
}

// Search functionality
function initializeSearch() {
    const searchToggle = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');

    searchToggle.addEventListener('click', () => {
        searchOverlay.style.display = 'flex';
        setTimeout(() => searchInput.focus(), 100);
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.style.display = 'none';
        searchInput.value = '';
    });

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.style.display = 'none';
            searchInput.value = '';
        }
    });

    // Search functionality
    searchInput.addEventListener('input', debounce(function(e) {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length > 2) {
            performSearch(searchTerm);
        }
    }, 300));
}

function performSearch(term) {
    // In a real application, this would make an API call
    console.log('Searching for:', term);
    // Show search results
}

// Products functionality
function initializeProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('loadMoreProducts');

    // Sample products data
    const products = [
        {
            id: 1,
            name: "Desktop Computerss",
            category: "Computers",
            price: 2000.00,
            image: "images/Desktop Computers.jfif",
            rating: 4.5,
            reviews: 128,
            description: "500GB Storage, 4GB RAM< 64bit Operating System, 2.40Gh."
        },
        {
            id: 2,
            name: "Laptop Computers",
            category: "Computers",
            price: 3999.00,
            image: "images/Laptops_thumb.jpg",
            rating: 4.8,
            reviews: 89,
            description: "1000TB Storage, 8GB RAM 64bit Operating System, 2.40Gh Graphic."
        },
        {
            id: 3,
            name: "Smart Phones",
            category: "Samsung Series",
            price: 4450.00,
            image: "images/Phones.jpg",
            rating: 4.3,
            reviews: 64,
            description: "64-140GB Storage, 4GB RAM, HD Camera, 4/5G Network."
        },
        {
            id: 4,
            name: "Orange/Africel",
            category: "Money Transfer",
            price: 50.99,
            image: "images/Afrimoney-Orange-Money.jpg",
            rating: 4.6,
            reviews: 156,
            description: "Cash in, Cash Out, Afrimoney and Orange Money with us at anytime of desire."
        },
        {
            id: 5,
            name: "WB-Money",
            category: "WeBine Money Transfer",
            price: 150.00,
            image: "images/WB Money Transfer.jpg",
            rating: 4.4,
            reviews: 203,
            description: "Globally Send Moeny via WB-Money to Africa, Asia, Middle East, Europe and the Americas."
        },
        {
            id: 6,
            name: "Bi-Lingual Services",
            category: "Languages",
            price: 49.99,
            image: "images/bf_logo_site.png",
            rating: 4.7,
            reviews: 92,
            description: "Come to us for all your bi-lingual work such as translation, tutoring and editing."
        }
    ];

    let currentFilter = 'all';
    let displayedProducts = 6;

    // Display products
    function displayProducts(filter = 'all') {
        const filteredProducts = filter === 'all' 
            ? products 
            : products.filter(product => product.category === filter);
        
        const productsToShow = filteredProducts.slice(0, displayedProducts);
        
        productsGrid.innerHTML = productsToShow.map(product => `
            <div class="product-card-grid fade-in-up" data-category="${product.category}">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">Le.${product.price}</div>
                    <div class="product-meta">
                        <div class="product-rating">
                            ${generateStars(product.rating)}
                            <span>(${product.reviews})</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-outline btn-small view-product" data-id="${product.id}">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-primary btn-small contact-seller" data-id="${product.id}">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Add event listeners to product buttons
        document.querySelectorAll('.view-product').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.closest('.view-product').dataset.id;
                const product = products.find(p => p.id == productId);
                showProductModal(product);
            });
        });

        document.querySelectorAll('.contact-seller').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.closest('.contact-seller').dataset.id;
                const product = products.find(p => p.id == productId);
                alert(`Contacting seller for: ${product.name}`);
            });
        });
    }

    // Filter products
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            displayedProducts = 6;
            displayProducts(currentFilter);
        });
    });

    // Load more products
    loadMoreBtn.addEventListener('click', () => {
        displayedProducts += 3;
        displayProducts(currentFilter);
        
        // Hide load more button if all products are displayed
        const totalProducts = currentFilter === 'all' 
            ? products.length 
            : products.filter(p => p.category === currentFilter).length;
            
        if (displayedProducts >= totalProducts) {
            loadMoreBtn.style.display = 'none';
        }
    });

    // Initial display
    displayProducts();
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Testimonials slider
function initializeTestimonials() {
    const testimonialTrack = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');

    const testimonials = [
        {
            name: "Amine M. Jalloh",
            role: "CEO, NUS Inc...",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            text: "Owner-1, head of computer and computer department, Company outsourcer, coordinator general."
        },
        {
            name: "Lukman M. Conteh",
            role: "CEO, NUS Inc...",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            text: "Onwer-2 head of finance services department, Company staff Aiditor and advicer."
        },
        {
            name: "Lamin Kamara",
            role: "Money Transfer Dept... Manager",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            text: "Financial services department senior manager, aligning the company financially internally and externally."
        },
        {
            name: "Abdulai Komba",
            role: "Computer Services Department",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            text: "Computer Services, desktop publishing department, designing, publishing, printing of domcuments."
        }
    ];

    let currentSlide = 0;

    function showSlide(index) {
        testimonialTrack.innerHTML = testimonials.map((testimonial, i) => `
            <div class="testimonial-slide" style="display: ${i === index ? 'block' : 'none'}">
                <div class="testimonial-card">
                    <img src="${testimonial.image}" alt="${testimonial.name}" class="testimonial-avatar">
                    <p class="testimonial-text">"${testimonial.text}"</p>
                    <h4 class="testimonial-author">${testimonial.name}</h4>
                    <p class="testimonial-role">${testimonial.role}</p>
                </div>
            </div>
        `).join('');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
        showSlide(currentSlide);
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Auto-advance slides
    setInterval(nextSlide, 5000);

    // Initial display
    showSlide(currentSlide);
}

// Contact form
function initializeContactForm() {
    const contactForm = document.getElementById('advertisingForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            business: document.getElementById('business').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };

        // Simulate form submission
        console.log('Form submitted:', formData);
        
        // Show success message
        alert('Thank you for your interest! Our team will contact you within 24 hours.');
        contactForm.reset();
    });
}

// Modal functionality
function initializeModal() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.querySelector('.close');

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showProductModal(product) {
    const modal = document.getElementById('productModal');
    const modalContent = document.getElementById('modalContent');

    modalContent.innerHTML = `
        <div class="modal-product">
            <img src="${product.image}" alt="${product.name}" class="modal-product-image">
            <div class="modal-product-info">
                <h2>${product.name}</h2>
                <div class="modal-product-price">Le.${product.price}</div>
                <div class="modal-product-rating">
                    ${generateStars(product.rating)}
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
                <p class="modal-product-description">${product.description}</p>
                <div class="modal-product-actions">
                    <button class="btn btn-primary btn-large">
                        <i class="fas fa-shopping-cart"></i> Contact Seller
                    </button>
                    <button class="btn btn-outline btn-large">
                        <i class="fas fa-heart"></i> Save for Later
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

// Animations
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.product-card-grid, .service-plan, .feature-item').forEach(el => {
        observer.observe(el);
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add some custom styles for modal
const modalStyles = `
    .modal-product {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        align-items: start;
    }
    
    .modal-product-image {
        width: 100%;
        border-radius: 10px;
    }
    
    .modal-product-info h2 {
        margin-bottom: 1rem;
        color: var(--text-color);
    }
    
    .modal-product-price {
        font-size: 2rem;
        font-weight: 700;
        color: var(--primary-color);
        margin-bottom: 1rem;
    }
    
    .modal-product-rating {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }
    
    .modal-product-description {
        line-height: 1.6;
        margin-bottom: 2rem;
        color: var(--text-light);
    }
    
    .modal-product-actions {
        display: flex;
        gap: 1rem;
    }
    
    @media (max-width: 768px) {
        .modal-product {
            grid-template-columns: 1fr;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);