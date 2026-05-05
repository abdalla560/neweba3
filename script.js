// ========== DOM ELEMENTS ==========
const hamburger = document.querySelector('.hamburger-btn');
const navLinks = document.querySelector('.links');
const loginBtn = document.querySelector('.login-btn');
const searchBtn = document.querySelector('.search-box button');

// ========== MOBILE NAVIGATION ==========
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Close nav button
document.querySelector('.close-btn').addEventListener('click', () => {
    navLinks.classList.remove('active');
});

// ========== SEARCH FUNCTIONALITY ==========
function performSearch() {
    const query = document.getElementById('searchInput').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    
    if (query || checkin || checkout) {
        // Simulate search with parameters
        const searchParams = new URLSearchParams({
            q: query,
            checkin: checkin,
            checkout: checkout,
            guests: guests
        });
        
        // Show search results simulation
        alert(`🔍 نتائج البحث:\n\n` +
              `• البحث عن: "${query || 'أي كامب/فندق'}"\n` +
              `• الوصول: ${checkin || 'أي تاريخ'}\n` +
              `• المغادرة: ${checkout || 'أي تاريخ'}\n` +
              `• النزلاء: ${guests || 'أي عدد'}\n\n` +
              `سيتم عرض ${Math.floor(Math.random() * 20 + 5)} نتيجة متاحة!\n\n` +
              `➡️ توجه لـ search.html`);
        
        // Redirect to search page with parameters
        // window.location.href = `search.html?${searchParams.toString()}`;
    } else {
        alert('⚠️ يرجى إدخال كلمة بحث أو تاريخ على الأقل');
    }
}

// Search on Enter key
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Set default dates (tomorrow and day after)
document.addEventListener('DOMContentLoaded', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(tomorrow);
    dayAfter.setDate(dayAfter.getDate() + 1);
    
    document.getElementById('checkin').valueAsDate = tomorrow;
    document.getElementById('checkout').valueAsDate = dayAfter;
});

// ========== SMOOTH SCROLLING ==========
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

// ========== ANIMATIONS & INTERACTIONS ==========
// Feature cards hover animation
document.querySelectorAll('.feature-card, .feature').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// CTA buttons hover
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-5px) scale(1.05)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0) scale(1)';
    });
});

// Search box input focus animation
document.querySelectorAll('.search-box input, .search-box select').forEach(input => {
    input.addEventListener('focus', () => {
        input.style.transform = 'scale(1.02)';
        input.parentNode.style.transform = 'scale(1.02)';
    });
    input.addEventListener('blur', () => {
        input.style.transform = 'scale(1)';
        input.parentNode.style.transform = 'scale(1)';
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255,255,255,0.98)';
        navbar.style.boxShadow = '0 5px 25px rgba(0,0,0,0.15)';
    } else {
        navbar.style.background = 'rgba(255,255,255,0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
});

// ========== COUNTER ANIMATIONS (Popular Camps) ==========
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// ========== LOADING ANIMATIONS ==========
window.addEventListener('load', () => {
    // Fade in content
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Animate stats if exist
    const stats = document.querySelectorAll('[data-counter]');
    stats.forEach(stat => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(stat, parseInt(stat.dataset.counter));
                    observer.unobserve(stat);
                }
            });
        });
        observer.observe(stat);
    });
});

// ========== FORM VALIDATION ==========
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#ff6b6b';
                isValid = false;
            } else {
                field.style.borderColor = '#e9ecef';
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            alert('⚠️ يرجى ملء جميع الحقول المطلوبة');
        }
    });
});

// ========== LOCAL STORAGE FOR DEMO ==========
function saveUserSession(userType, userData) {
    const session = {
        type: userType,
        data: userData,
        loginTime: new Date().toISOString()
    };
    localStorage.setItem('nuweibaUser', JSON.stringify(session));
    console.log('👤 تم حفظ جلسة المستخدم: - script.js:202', session);
}

function checkUserSession() {
    const user = localStorage.getItem('nuweibaUser');
    if (user) {
        console.log('✅ مستخدم مسجل دخول: - script.js:208', JSON.parse(user));
        // Update UI to show logged in state
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.textContent = '📤 تسجيل خروج';
        loginBtn.href = '#';
        loginBtn.onclick = () => {
            localStorage.removeItem('nuweibaUser');
            location.reload();
        };
    }
}

// Check session on load
checkUserSession();

// ========== PERFORMANCE OPTIMIZATIONS ==========
if ('IntersectionObserver' in window) {
    // Lazy load images if exist
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Preload critical resources
const links = [
    'login.html',
    'camps.html',
    'hotels.html'
];
links.forEach(link => {
    const linkTag = document.createElement('link');
    linkTag.rel = 'prefetch';
    linkTag.href = link;
    document.head.appendChild(linkTag);
});

console.log('🚀 نويبع بوك جاهز! جميع الوظائف محملة بنجاح. - script.js:255');