// Scroll Progress
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const scrollBar = document.getElementById('scroll-progress');
    if (scrollBar) scrollBar.style.width = scrolled + "%";
    
    // Navbar Scroll Effect
    const nav = document.getElementById('navbar');
    if (nav) {
        if (winScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger stats animation if entry is the why-us section
            if (entry.target.classList.contains('why-us')) {
                animateStats();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('section, .step').forEach(section => {
    observer.observe(section);
});

// Stats Counter Animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        if (stat.classList.contains('animated')) return;
        stat.classList.add('animated');
        
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCount = () => {
            current += increment;
            if (current < target) {
                stat.innerText = Math.ceil(current) + (stat.getAttribute('data-target') == "98" ? "%" : "+");
                requestAnimationFrame(updateCount);
            } else {
                stat.innerText = target + (stat.getAttribute('data-target') == "98" ? "%" : "+");
            }
        };
        updateCount();
    });
}

// Mobile Menu (Simple toggle for demo)
const menuBtn = document.getElementById('menu-btn');
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        alert('تم فتح القائمة (يمكن تفعيلها في النسخة الكاملة)');
    });
}

// Form Submission (Demo)
const bookingForm = document.querySelector('.booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('تم استلام طلبك بنجاح! سنتواصل معك قريباً.');
    });
}
