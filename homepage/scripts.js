// Themes for "Themes You'll Love" section
const scrollThemes = [
    {
        title: "House Party Vibes",
        desc: "Lounge lighting, music, friends & fun",
        img: "images/housep.jpg"
    },
    {
        title: "Cultural Fest Eve",
        desc: "Tradition, lights & cultural spark",
        img: "images/cultur.jpg"
    },
    {
        title: "DJ Lounge Night",
        desc: "Beats, cocktails & neon vibes",
        img: "images/dj.jpg"
    },
    {
        title: "Haldi & Mehndi Setup",
        desc: "Florals, rituals & vibrant moments",
        img: "images/hldi.jpg"
    },
    {
        title: "Roka Ceremony",
        desc: "Traditional decor & warm beginnings",
        img: "images/roka.jpg"
    },
    {
        title: "Themed Kids Party",
        desc: "Cartoons, balloons & full of smiles",
        img: "images/kidsparty.jpg"
    }
];

// Themes for "Discover Your Perfect Theme" section
const moodThemes = {
    romantic: [
        {
            title: "🌹 Candlelight Dinner",
            desc: "An elegant rooftop evening with rose petals and violin music.",
            img: "/images/rom.jpg"
        },
        {
            title: "💖 Proposal Under Stars",
            desc: "Twinkling fairy lights, soft music, and a magical yes moment.",
            img: "/images/proposal.jpg"
        }
    ],
    fun: [
        {
            title: "🎉 Neon Pool Party",
            desc: "Glow sticks, pool floaties, and pumping beats all night.",
            img: "/images/pool.jpg"
        }
    ],
    classy: [
        {
            title: "👔 Black Tie Dinner",
            desc: "Formal setup with chandeliers, suited staff and a wine bar.",
            img: "/images/blacktie.jpg"
        }
    ],
    adventurous: [
        {
           title: "🎨 Painting Fiesta",
            desc: "Unleash creativity with easels, colorful canvases, brush stations, and a mini gallery wall.",
            img: "/images/art.jpg"
        }
    ],
    cultural: [
        {
            title: "🪔 Diwali Night",
            desc: "Rangoli paths, lanterns, sweets and classical music.",
            img: "/images/diwali.jpg"
        }
    ]
};

// Main initialization
// Themes data and other constants remain the same...

document.addEventListener("DOMContentLoaded", function() {
    // First hide all dropdowns by default
    hideAllDropdowns();
    
    // Then initialize all functionality
    initMobileMenu();
    initSlider();
    initThemeCarousel();
    initMoodSelector();
    initViewAllButton();
    initLocationHandlers();
    initDropdowns();
    setupDropdowns()
});

function setupDropdowns() {
    const dropdowns = document.querySelectorAll('.group[id$="-dropdown"]');
    
    // Hide all dropdowns by default
    hideAllDropdowns();
    
    // Setup each dropdown
    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector('button');
        
        // Desktop - hover behavior
        dropdown.addEventListener('mouseenter', () => {
            if (window.innerWidth >= 768) {
                hideAllDropdowns();
                dropdown.classList.add('active');
            }
        });
        
        dropdown.addEventListener('mouseleave', () => {
            if (window.innerWidth >= 768) {
                dropdown.classList.remove('active');
            }
        });
        
        // Mobile - click behavior
        button.addEventListener('click', (e) => {
            if (window.innerWidth < 768) {
                e.preventDefault();
                e.stopPropagation();
                
                const isActive = dropdown.classList.contains('active');
                hideAllDropdowns();
                
                if (!isActive) {
                    dropdown.classList.add('active');
                }
            }
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.group[id$="-dropdown"]')) {
            hideAllDropdowns();
        }
    });
}

function hideAllDropdowns() {
    document.querySelectorAll('.group[id$="-dropdown"]').forEach(dropdown => {
        dropdown.classList.remove('active');
    });
}
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('hidden');
            navLinks.classList.toggle('flex');
            navLinks.classList.toggle('flex-col');
            navLinks.classList.toggle('items-start');
            navLinks.classList.toggle('bg-[#ee643e]');
            navLinks.classList.toggle('w-full');
            navLinks.classList.toggle('mt-2.5');
            navLinks.classList.toggle('gap-2.5');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks?.contains(e.target) && !menuToggle?.contains(e.target)) {
            navLinks?.classList.add('hidden');
            navLinks?.classList.remove('flex', 'flex-col', 'items-start', 'bg-[#ee643e]', 'w-full', 'mt-2.5', 'gap-2.5');
        }
    });
}
// Rest of your functions remain the same...

function initSlider() {
    const slider = document.getElementById('slider');
    if (!slider) return;

    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');

    let currentIndex = 0;
    const slideCount = slides.length;
    let slideInterval;

    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('bg-opacity-100', index === currentIndex);
            dot.classList.toggle('bg-opacity-50', index !== currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slideCount;
        updateSlider();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateSlider();
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
            resetInterval();
        });
    });

    if (dots.length > 0) dots[0].classList.add('bg-opacity-100');
    resetInterval();
}

function initThemeCarousel() {
    const container = document.getElementById('scrollContainer');
    if (!container) return;

    // Create card template
    const template = document.createElement('template');
    template.innerHTML = `
        <div class="relative min-w-[90%] sm:min-w-[320px] h-72 rounded-2xl overflow-hidden snap-start group shadow-lg hover:scale-[1.02] transition">
            <img class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-5 flex flex-col justify-end">
                <h3 class="text-white text-xl font-bold"></h3>
                <p class="text-white text-sm"></p>
            </div>
        </div>
    `;

    // Add themes to container
    scrollThemes.forEach(theme => {
        const clone = template.content.cloneNode(true);
        const img = clone.querySelector('img');
        img.src = theme.img;
        img.alt = theme.title;
        clone.querySelector('h3').textContent = theme.title;
        clone.querySelector('p').textContent = theme.desc;
        container.appendChild(clone);
    });

    // Scroll buttons
    document.getElementById('scrollLeftBtn')?.addEventListener('click', () => {
        container.scrollBy({ left: -400, behavior: 'smooth' });
    });
    
    document.getElementById('scrollRightBtn')?.addEventListener('click', () => {
        container.scrollBy({ left: 400, behavior: 'smooth' });
    });

    // Auto-scroll
    setInterval(() => {
        if (container.scrollLeft + container.offsetWidth >= container.scrollWidth - 10) {
            container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            container.scrollBy({ left: 340, behavior: 'smooth' });
        }
    }, 4000);
}

function initMoodSelector() {
    let selectedMood = "romantic";
    const moodButtons = document.querySelectorAll('.mood-btn');
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseBox = document.getElementById('surpriseBox');

    if (!moodButtons.length || !surpriseBtn || !surpriseBox) return;

    // Set initial underline for default mood
    document.querySelector('.mood-btn.active').style.textDecoration = 'underline';

    // Mood selection
    moodButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class and underline from all buttons
            moodButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.textDecoration = 'none';
            });
            
            // Add active class and underline to clicked button
            this.classList.add('active');
            this.style.textDecoration = 'underline';
            
            // Update selected mood
            selectedMood = this.dataset.mood;
        });
    });

    // Surprise button
    surpriseBtn.addEventListener('click', function() {
        const themes = moodThemes[selectedMood];
        if (!themes || !themes.length) return;

        const randomTheme = themes[Math.floor(Math.random() * themes.length)];
        
        document.getElementById('surpriseImg').src = randomTheme.img;
        document.getElementById('surpriseText').textContent = randomTheme.title;
        document.getElementById('surpriseDesc').textContent = randomTheme.desc;
        
        surpriseBox.classList.remove('hidden');
        setTimeout(() => {
            surpriseBox.classList.remove('opacity-0', 'translate-y-4');
        }, 10);
        
        if (window.confetti) {
            confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        }
    });
}


function initViewAllButton() {
    const btn = document.getElementById('viewAllBtn');
    const container = document.getElementById('categoryGrid');
    const template = document.getElementById('extraCards');

    if (btn && container && template) {
        btn.addEventListener('click', () => {
            const cards = template.content.cloneNode(true);
            container.appendChild(cards);
            btn.style.display = 'none';
        });
    }
}

function initLocationHandlers() {
    const locationBtns = document.querySelectorAll('button[onclick^="getUserLocation"], button[onclick^="submitLocation"]');
    
    locationBtns.forEach(btn => {
        const action = btn.getAttribute('onclick');
        btn.removeAttribute('onclick');
        btn.addEventListener('click', function() {
            if (action.includes('getUserLocation')) {
                getUserLocation();
            } else {
                submitLocation();
            }
        });
    });
}

function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                showToast("Location detected successfully!");
                document.querySelector("#locationInput").value = "Detected via GPS";
                hideVenueFinder();
            },
            () => showToast("Unable to detect location. Please enter manually.")
        );
    } else {
        showToast("Geolocation is not supported by your browser.");
    }
}

function submitLocation() {
    const location = document.getElementById("locationInput").value.trim();
    if (location) {
        showToast(`Searching venues near "${location}"`);
        hideVenueFinder();
    } else {
        showToast("Please enter a valid location.");
    }
}

function hideVenueFinder() {
    const overlay = document.getElementById("venueFinderOverlay");
    if (overlay) overlay.style.display = "none";
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (toast) {
        toast.textContent = message;
        toast.classList.remove("hidden");
        setTimeout(() => toast.classList.add("hidden"), 3000);
    }
}