// This function must be in the global scope to be accessible by the 'onsubmit' attribute in the HTML
function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML; // Use innerHTML to save the icon and text
    btn.textContent = 'Sending...';

    // Simulate a network request for form submission
    setTimeout(() => {
        btn.textContent = 'Sent!';
        setTimeout(() => {
            btn.innerHTML = originalText;
            form.reset();
        }, 2000);
    }, 1500);
}

// This event listener waits for the initial HTML document to be loaded and parsed
document.addEventListener("DOMContentLoaded", function () {

    // --- Element Selections ---
    const preloader = document.querySelector('.preloader');
    const pageBody = document.body;
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header .icon-nav a');
    const scrollUpBtn = document.querySelector('.scroll-up-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const progressBar = document.querySelector('.progress-bar');

    // --- Preloader Hiding Logic ---
    if (preloader) {
        pageBody.style.overflow = 'hidden'; // Prevent scrolling while preloader is active

        // Use a simple timeout to hide the preloader. This is more reliable than waiting for all images to load.
        setTimeout(() => {
            preloader.classList.add('hidden');
            pageBody.style.overflow = ''; // Restore scrolling
        }, 1200); // Hide after 1.2 seconds. This gives the CSS animation time to play.
    }


    // --- Theme Toggler ---
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        pageBody.classList.add(currentTheme);
        if (currentTheme === 'light-theme' && themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    } else {
        pageBody.classList.add('dark-theme'); // Default to dark theme
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            pageBody.classList.toggle('light-theme');
            pageBody.classList.toggle('dark-theme');

            let theme = 'dark-theme';
            if (pageBody.classList.contains('light-theme')) {
                theme = 'light-theme';
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
            localStorage.setItem('theme', theme);
        });
    }

    // --- Reveal On Scroll (looping) ---
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible'); // ✅ allows re-trigger
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // --- Scroll Event Listener ---
    window.addEventListener('scroll', () => {
        // Progress Bar
        if (progressBar) {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + "%";
        }

        // Active Nav Link
        let current = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });

        // Scroll Up Button
        if (scrollUpBtn) {
            if (window.scrollY > 200) {
                scrollUpBtn.classList.add('show');
            } else {
                scrollUpBtn.classList.remove('show');
            }
        }
    });

    // --- Scroll Up Button Click ---
    if (scrollUpBtn) {
        scrollUpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});