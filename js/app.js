document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================================
       THEME TOGGLE
       Handles the switching between dark mode and light mode
       ========================================================================= */
    const themeToggleButton = document.getElementById('theme-toggle');
    const rootHtmlElement = document.documentElement;
    const themeIconElement = themeToggleButton.querySelector('i');

    // Check if the user has previously selected a theme
    const savedUserTheme = localStorage.getItem('theme');
    
    if (savedUserTheme) {
        rootHtmlElement.setAttribute('data-theme', savedUserTheme);
        updateThemeIcon(savedUserTheme);
    } else {
        // If no preference is saved, default to dark mode for a sleek futuristic vibe
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (systemPrefersDark) {
            rootHtmlElement.setAttribute('data-theme', 'dark');
            updateThemeIcon('dark');
        }
    }

    // Toggle theme on button click
    themeToggleButton.addEventListener('click', () => {
        const currentActiveTheme = rootHtmlElement.getAttribute('data-theme');
        const newlySelectedTheme = currentActiveTheme === 'dark' ? 'light' : 'dark';
        
        rootHtmlElement.setAttribute('data-theme', newlySelectedTheme);
        localStorage.setItem('theme', newlySelectedTheme);
        
        // Add a spinning animation to the icon while it switches
        themeIconElement.classList.add('rotating');
        setTimeout(() => {
            updateThemeIcon(newSelectedTheme);
            themeIconElement.classList.remove('rotating');
        }, 300);
    });

    // Helper function to change the moon/sun icon
    function updateThemeIcon(themeMode) {
        if (themeMode === 'dark') {
            themeIconElement.className = 'ph ph-moon-stars';
        } else {
            themeIconElement.className = 'ph ph-sun';
        }
    }

    /* =========================================================================
       NAVIGATION HIHGLIGHTING
       ========================================================================= */
    const pageSections = document.querySelectorAll('section');
    const navigationLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        pageSections.forEach(section => {
            const sectionTopPosition = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTopPosition - sectionHeight / 3)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navigationLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });

    /* =========================================================================
       SCROLL REVEAL ANIMATIONS
       ========================================================================= */
    const scrollAnimatedElements = document.querySelectorAll('.reveal');
    
    const animateElementsOnScroll = () => {
        for (let i = 0; i < scrollAnimatedElements.length; i++) {
            const currentWindowHeight = window.innerHeight;
            const elementTopPosition = scrollAnimatedElements[i].getBoundingClientRect().top;
            const triggerDistance = 100; 

            if (elementTopPosition < currentWindowHeight - triggerDistance) {
                scrollAnimatedElements[i].classList.add('active');


                if (scrollAnimatedElements[i].classList.contains('skill-ring')) {
                    const skillPercentage = scrollAnimatedElements[i].getAttribute('data-percent');
                    const svgProgressCircle = scrollAnimatedElements[i].querySelector('.progress');
                    const circleCircumference = 283; 
                    
                    const strokeOffsetToHide = circleCircumference - (skillPercentage / 100) * circleCircumference;
                    svgProgressCircle.style.strokeDashoffset = strokeOffsetToHide;
                }
            }
        }
    };

    window.addEventListener('scroll', animateElementsOnScroll);
    animateElementsOnScroll(); 
    /* =========================================================================
       PARALLAX BACKGROUND SCROLLING
       ========================================================================= */
    const parallaxBackgroundLayers = document.querySelectorAll('.parallax-wrapper');
    
    window.addEventListener('scroll', () => {
        const totalPixelsScrolled = window.scrollY;
        
        parallaxBackgroundLayers.forEach(layer => {
            const parallaxScrollSpeed = layer.getAttribute('data-speed');
            layer.style.transform = `translateY(${totalPixelsScrolled * parallaxScrollSpeed}px)`;
        });
    });

    /* =========================================================================
       CONTACT FORM SUCCESS MODAL
       ========================================================================= */
    const userContactForm = document.getElementById('contactForm');
    const successPopupModal = document.getElementById('successModal');
    const closePopupButton = document.getElementById('closeModal');

    if (userContactForm) {
        userContactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            successPopupModal.classList.add('active');
            
            userContactForm.reset();
        });
    }

    if (closePopupButton && successPopupModal) {
        closePopupButton.addEventListener('click', () => {
            successPopupModal.classList.remove('active');
        });

        successPopupModal.addEventListener('click', (event) => {
            if (event.target === successPopupModal) {
                successPopupModal.classList.remove('active');
            }
        });
    }
});
