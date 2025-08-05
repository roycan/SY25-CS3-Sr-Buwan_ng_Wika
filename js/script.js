// JavaScript for Buwan ng Wika Website

// Sample student data - In a real application, this would come from a database
const sampleStudents = [
    {
        name: "Joshua Paul Mallari",
        grade: "9",
        category: "traditional",
        description: "I am wearing a traditional vest from the Ifugao Tribe that was given to my Father",
        image: "images/samples/mallari.png",
        date: "2025-08-04"
    },

    {
        name: "Patricia Ysabel Santos",
        grade: "9",
        category: "modern",
        description: "Wearing my mom’s Filipiniana that she bought this summer that I find pretty.",
        image: "images/samples/santos.png",
        date: "2025-08-04"
    },
    {
        name: "Keone Robled",
        grade: "9",
        category: "formal",
        description: " Wearing My Barong Tagalog for the Buwan ng Wika Kasuotang Filipino to respect the tradition!.",
        image: "images/samples/keone.png",
        date: "2025-08-04"
    },
    {
        name: "Amber Daphne Buico",
        grade: "9",
        category: "traditional",
        description: "Wearing my 3 year old Filipiniana costume that still fits me.  Worn this fit since grade 6! It only means one thing—I did not grow at all",
        image: "images/samples/buico.png",
        date: "2025-08-04"
    },
{
        name: "Ruth Esther dela Fuente",
        grade: "9",
        category: "traditional",
        description: "#crammedcostume (i don't have a filipiniana whoops)",
        image: "images/samples/delaFuente.png",
        date: "2025-08-04"
    },

{
        name: "Audrey Margaret Tan “Maggie”",
        grade: "9",
        category: "modern",
        description: "Wearing a blue dress and bolero + heels that lowk make me look like a teacher",
        image: "images/samples/tan.png",
        date: "2025-08-04"
    },
{
        name: "Sophia Ysabelle Salvador",
        grade: "9",
        category: "modern",
        description: "Wearing my PSHS uniform because I forgot my filipiniana at home.",
        image: "images/samples/salvador.png",
        date: "2025-08-04"
    },
{
        name: "David Emmnauel V. Babaran",
        grade: "9",
        category: "modern",
        description: "Wearing my father’s spare barong, since I couldn’t find any other barongs, and my old ones don’t fit me anymore .",
        image: "images/samples/babaran.png",
        date: "2025-08-04"
    },
{
        name: "Reeva Emerille Tapia",
        grade: "9",
        category: "traditional",
        description: "Wearing my filipiniana with a simple pattern but bright vibe!",
        image: "images/samples/tapia.png",
        date: "2025-08-01"
    },
{
        name: "Rachelle Ceana Angela Gucyam",
        grade: "9",
        category: "traditional",
        description: "Wearing the Filipiñana that has my favorite color green and the Filipiñana I am most loyal to.",
        image: "images/samples/gucyam.png",
        date: "2025-08-04"
    },
    {
        name: "Miguel Yague",
        grade: "9",
        category: "traditional",
        description: "Wearing an old barong",
        image: "images/samples/yague.png",
        date: "2025-08-04"
    },
    {
        name: "Ryan Gavin Balares",
        grade: "9",
        category: "traditional",
        description: "Wearing a barong tagalog my parents got recently",
        image: "images/samples/balares.png",
        date: "2025-08-04"
    },
    {
        name: "Mateo Uno Dulay, Bettina Frances Fernandez, Reign Mckayla Saquing, Emma Noelle Tancinco",
        grade: "9",
        category: "traditional",
        description: `Wearing my Barong Tagalog for extra credit lol :D \n
           Wearing my filipiniana because I didn't want to go to school with my regular uniform, also for bonuses. \n
           Wearing my uniform because technically... I'm a PHILIPPINE science high school student :3 \n
           I got this from one of my friends :DDDD (i dont have filipiniana)`,
        image: "images/samples/Sr8_9_22_26.png",
        date: "2025-08-04"
    },
        {
        name: "Zach Magat",
        grade: "9",
        category: "modern",
        description: "Wearing my dad’s barong since my old ones don’t fit me.",
        image: "images/samples/magat.png",
        date: "2025-08-04"
    },
    {
        name: "Luis Miguel de Guzman",
        grade: "9",
        category: "formal",
        description: "I am wearing a formal barong used by my father when he attends meetings in his line of work.",
        image: "images/samples/deguzman.png",
        date: "2025-08-04"
    },
    {
        name: "Tim B. Surla",
        grade: "9",
        category: "formal",
        description: "I am wearing a barong that I wore to my Grade 6 Graduation and a few other events.",
        image: "images/samples/surla.png",
        date: "2025-08-04"
    },
        {
        name: "Ramos Jann Albee",
        grade: "9",
        category: "modern",
        description: "Wearing normal uniform since my parent doesnt wanna spend money huhu.",
        image: "images/samples/ramos.png",
        date: "2025-08-04"
    },
    {
        name: "Jose Angelo Perez",
        grade: "9",
        category: "traditional",
        description: "Wearing a Barong Tagalog I borrowed from my younger brother... Somehow fits me",
        image: "images/samples/perez.png",
        date: "2025-08-04"
    },
    {
        name: "Brentt Sayo",
        grade: "9",
        category: "traditional",
        description: "Wearing the barong my family has had for quite a time, still wearing it with Filipino pride.",
        image: "images/samples/sayo.png",
        date: "2025-08-04"
    },
    {
        name: "Foronda, Kleo, Flores, Zaira, Lee, Yu",
        grade: "9",
        category: "traditional",
        description: "Making our ancestors proud🦅🦅🦅🇵🇭🇵🇭",
        image: "images/samples/foronda_flores_lee.png",
        date: "2025-08-04"
    },
    {
        name: "Rafael Yague",
        grade: "9",
        category: "traditional",
        description: "Clothes from SM north.",
        image: "images/samples/rafael.png",
        date: "2025-08-04"
    },
    {
        name: "Jairo Stian Reolizo",
        grade: "9",
        category: "formal",
        description: "I am wearing my dad’s gray barong that he uses in some events (my barong doesn’t fit me anymore :( ).",
        image: "images/samples/reolizo.png",
        date: "2025-08-04"
    }
];

// Global variables
let currentFilter = 'all';
let displayedPhotos = 3;
const photosPerLoad = 3;
let allPhotos = [...sampleStudents];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize website functionality
function initializeWebsite() {
    setupNavigation();
    setupPhotoGallery();
    setupFilterButtons();
    setupModal();
    setupPhotoSubmission();
    setupScrollEffects();
    animateCounters();
    createScrollToTopButton();
}

// Navigation functionality
function setupNavigation() {
    // Mobile menu toggle
    const burger = document.querySelector('.navbar-burger');
    const menu = document.querySelector('.navbar-menu');
    
    if (burger && menu) {
        burger.addEventListener('click', function() {
            burger.classList.toggle('is-active');
            menu.classList.toggle('is-active');
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (menu && menu.classList.contains('is-active')) {
                    burger.classList.remove('is-active');
                    menu.classList.remove('is-active');
                }
            }
        });
    });
}

// Photo gallery functionality
function setupPhotoGallery() {
    renderPhotos();
    
    // Load more button
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMorePhotos);
    }
}

// Render photos in the gallery
function renderPhotos() {
    const photoGrid = document.getElementById('photo-grid');
    if (!photoGrid) return;
    
    // Filter photos based on current filter
    const filteredPhotos = currentFilter === 'all' 
        ? allPhotos 
        : allPhotos.filter(photo => photo.category === currentFilter);
    
    // Get photos to display
    const photosToShow = filteredPhotos.slice(0, displayedPhotos);
    
    // Clear grid
    photoGrid.innerHTML = '';
    
    // Add photos
    photosToShow.forEach((student, index) => {
        const photoCard = createPhotoCard(student, index);
        photoGrid.appendChild(photoCard);
    });
    
    // Update load more button visibility
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = displayedPhotos >= filteredPhotos.length ? 'none' : 'block';
    }
    
    // Update counters
    updateCounters();
}

// Create a photo card element
function createPhotoCard(student, index) {
    const column = document.createElement('div');
    column.className = 'column is-4';
    
    // Use the actual image from student data, fallback to placeholder if not available
    const imageUrl = student.image || `https://picsum.photos/400/250?random=${index + 1}`;
    
    column.innerHTML = `
        <div class="card photo-card fade-in" data-student='${JSON.stringify(student)}'>
            <div class="card-image">
                <figure class="image">
                    <img src="${imageUrl}" alt="${student.name}" loading="lazy">
                </figure>
            </div>
            <div class="card-content">
                <div class="media">
                    <div class="media-content">
                        <p class="title is-5">${student.name}</p>
                        <p class="subtitle is-6">Grade ${student.grade}</p>
                    </div>
                </div>
                <div class="content">
                    <p>${student.description.substring(0, 100)}${student.description.length > 100 ? '...' : ''}</p>
                    <span class="tag is-primary category-tag">${formatCategory(student.category)}</span>
                    <br>
                    <small class="has-text-grey">
                        <i class="fas fa-calendar"></i> ${formatDate(student.date)}
                    </small>
                </div>
            </div>
        </div>
    `;
    
    // Add click event for modal
    const card = column.querySelector('.photo-card');
    card.addEventListener('click', () => openPhotoModal(student, imageUrl));
    
    return column;
}

// Format category for display
function formatCategory(category) {
    const categories = {
        'traditional': 'Traditional',
        'modern': 'Modern Filipino',
        'formal': 'Formal Wear'
    };
    return categories[category] || category;
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
    });
}

// Load more photos
function loadMorePhotos() {
    displayedPhotos += photosPerLoad;
    renderPhotos();
}

// Setup filter buttons
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('is-primary');
                btn.classList.add('is-outlined');
            });
            
            this.classList.remove('is-outlined');
            this.classList.add('is-primary');
            
            // Update filter and reset display
            currentFilter = this.dataset.filter;
            displayedPhotos = photosPerLoad;
            renderPhotos();
        });
    });
}

// Modal functionality
function setupModal() {
    const modal = document.getElementById('photo-modal');
    const modalClose = modal.querySelector('.modal-close');
    const modalBackground = modal.querySelector('.modal-background');
    
    // Close modal events
    [modalClose, modalBackground].forEach(element => {
        element.addEventListener('click', closePhotoModal);
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('is-active')) {
            closePhotoModal();
        }
    });
}

// Open photo modal
function openPhotoModal(student, imageUrl) {
    const modal = document.getElementById('photo-modal');
    const modalImage = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-name');
    const modalDescription = document.getElementById('modal-description');
    
    modalImage.src = imageUrl;
    modalImage.alt = student.name;
    modalName.textContent = `${student.name} - Grade ${student.grade}`;
    modalDescription.innerHTML = `
        <p>${student.description}</p>
        <p><span class="tag is-primary">${formatCategory(student.category)}</span></p>
        <p><small><i class="fas fa-calendar"></i> ${formatDate(student.date)}</small></p>
    `;
    
    modal.classList.add('is-active');
    document.body.classList.add('is-clipped');
}

// Close photo modal
function closePhotoModal() {
    const modal = document.getElementById('photo-modal');
    modal.classList.remove('is-active');
    document.body.classList.remove('is-clipped');
}

// Photo submission functionality
function setupPhotoSubmission() {
    const form = document.getElementById('photo-submit-form');
    const fileInput = form.querySelector('.file-input');
    const fileName = form.querySelector('.file-name');
    
    // File input change event
    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            fileName.textContent = this.files[0].name;
        } else {
            fileName.textContent = 'No file selected';
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handlePhotoSubmission(this);
    });
}

// Handle photo submission
function handlePhotoSubmission(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Show loading state
    submitButton.classList.add('is-loading');
    
    // Simulate submission (in real app, this would send to server)
    setTimeout(() => {
        submitButton.classList.remove('is-loading');
        
        // Show success message
        showNotification('Photo submitted successfully! It will be reviewed before being added to the gallery.', 'success');
        
        // Reset form
        form.reset();
        form.querySelector('.file-name').textContent = 'No file selected';
        
        // Add to local array (simulation)
        const newStudent = {
            name: formData.get('name') || 'Anonymous',
            grade: formData.get('grade') || '?',
            category: formData.get('category') || 'traditional',
            description: formData.get('description') || 'No description provided',
            image: 'images/samples/new-student.jpg',
            date: new Date().toISOString().split('T')[0]
        };
        
        allPhotos.unshift(newStudent);
        renderPhotos();
        
    }, 2000);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification is-${type} is-fixed`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <button class="delete"></button>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
    
    // Manual close
    notification.querySelector('.delete').addEventListener('click', () => {
        notification.remove();
    });
}

// Scroll effects
function setupScrollEffects() {
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        
        // Show/hide scroll to top button
        const scrollTopBtn = document.querySelector('.scroll-top');
        if (scrollTopBtn) {
            if (scrollTop > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }
        
        // Navbar background on scroll
        const navbar = document.querySelector('.navbar');
        if (scrollTop > 50) {
            navbar.style.background = 'rgba(0, 82, 204, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '';
            navbar.style.backdropFilter = '';
        }
    });
}

// Create scroll to top button
function createScrollToTopButton() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollTopBtn);
}

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('#student-count, #photo-count');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Animate individual counter
function animateCounter(element) {
    const target = element.id === 'student-count' ? allPhotos.length : allPhotos.length;
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Update counters
function updateCounters() {
    const studentCount = document.getElementById('student-count');
    const photoCount = document.getElementById('photo-count');
    
    if (studentCount) studentCount.textContent = allPhotos.length;
    if (photoCount) photoCount.textContent = allPhotos.length;
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .is-fixed {
        position: fixed !important;
    }
`;
document.head.appendChild(style);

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

// Initialize lazy loading for images
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Export functions for global access
window.BuwanNgWika = {
    addPhoto: function(studentData) {
        allPhotos.unshift(studentData);
        renderPhotos();
    },
    
    filterPhotos: function(category) {
        currentFilter = category;
        displayedPhotos = photosPerLoad;
        renderPhotos();
    },
    
    getPhotos: function() {
        return [...allPhotos];
    }
};
