
    // ==================== IMAGE SLIDER FUNCTIONALITY ====================
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slider-slide');
    const track = document.getElementById('sliderTrack');
    const dotsContainer = document.getElementById('sliderDots');
    let slideInterval;
    let isPlaying = true;
    
    function updateSlider() {
        if (track) {
            const slideWidth = slides[0].clientWidth;
            track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
            
            // Update active class on slides
            slides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.classList.add('active-slide');
                } else {
                    slide.classList.remove('active-slide');
                }
            });
            
            // Update dots
            const dots = document.querySelectorAll('.slider-dot');
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
    }
    
    function nextSlide() {
        if (slides.length > 0) {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlider();
            resetInterval();
        }
    }
    
    function prevSlide() {
        if (slides.length > 0) {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateSlider();
            resetInterval();
        }
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
        resetInterval();
    }
    
    function createDots() {
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('slider-dot');
                if (index === currentSlide) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(index));
                dotsContainer.appendChild(dot);
            });
        }
    }
    
    function startAutoSlide() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            if (isPlaying) nextSlide();
        }, 5000);
    }
    
    function resetInterval() {
        if (slideInterval) clearInterval(slideInterval);
        startAutoSlide();
    }
    
    function stopAutoSlide() {
        isPlaying = false;
        if (slideInterval) clearInterval(slideInterval);
    }
    
    function startAutoSlideOnHover() {
        const sliderContainer = document.querySelector('.slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopAutoSlide);
            sliderContainer.addEventListener('mouseleave', () => {
                isPlaying = true;
                startAutoSlide();
            });
        }
    }
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateSlider();
        }, 100);
    });
    
    // Initialize slider
    if (slides.length > 0) {
        createDots();
        startAutoSlide();
        startAutoSlideOnHover();
        
        // Add event listeners for buttons
        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    }

    // ==================== TRANSLATION DICTIONARY ====================
    const translations = {
        en: {
            nav_home: "Home", nav_about: "About", nav_services: "Services", nav_gallery: "Gallery", nav_contact: "Contact",
            book_now: "Book Now",
            hero_title_span: "Transform Your", hero_title_highlight: "Special Moments", hero_title_end: "Into Masterpieces",
            hero_sub: "Premium decoration for weddings, parties, anniversaries & corporate events. Let us bring your vision to life with elegance and creativity.",
            plan_event: "Plan Your Event →",
            stat_events: "500+", stat_events_label: "Events", stat_satisfaction: "98%", stat_satisfaction_label: "Satisfaction", stat_years: "10+", stat_years_label: "Years",
            slider_title: "Our Beautiful Work", slider_sub: "Browse through our stunning event transformations",
            slide1_title: "Elegant Wedding Setup", slide1_desc: "Luxury wedding decoration with floral arches and ambient lighting",
            slide2_title: "Vibrant Birthday Party", slide2_desc: "Colorful themed decorations for unforgettable celebrations",
            slide3_title: "Professional Corporate Event", slide3_desc: "Elegant corporate gala with branded decorations",
            slide4_title: "Romantic Anniversary", slide4_desc: "Timeless designs for milestone celebrations",
            services_title: "Our Premium Services", services_sub: "We create unforgettable experiences with our signature decoration styles",
            service_wedding_title: "Wedding Decoration", service_wedding_desc: "Beautiful arches, flower paths, table decorations, and soft lighting to make your special day perfect.",
            service_wedding_feat1: "Ceremony Setup", service_wedding_feat2: "Reception Decor", service_wedding_feat3: "Floral Arrangements",
            service_party_title: "Party Decoration", service_party_desc: "Birthdays, bridal showers, themed parties with vibrant decor and custom backdrops.",
            service_party_feat1: "Themed Decor", service_party_feat2: "Balloon Garlands", service_party_feat3: "Photo Backdrops",
            service_anniversary_title: "Anniversary Decor", service_anniversary_desc: "Romantic backdrops, elegant table settings & timeless designs for milestone celebrations.",
            service_anniversary_feat1: "Romantic Lighting", service_anniversary_feat2: "Custom Signage", service_anniversary_feat3: "Memory Displays",
            service_corporate_title: "Corporate Events", service_corporate_desc: "Gala dinners, conferences, product launches with professional branding integration.",
            service_corporate_feat1: "Stage Design", service_corporate_feat2: "Branded Decor", service_corporate_feat3: "Lighting & AV",
            testimonials_title: "What Our Clients Say",
            testimonial1_text: "\"Absolutely stunning! They transformed our wedding into a fairytale. Every detail was perfect.\"",
            testimonial1_name: "— Sarah & Michael",
            testimonial2_text: "\"Professional, creative, and stress-free. Our corporate gala was a huge success thanks to their team.\"",
            testimonial2_name: "— James K., Corporate Client",
            testimonial3_text: "\"The 25th anniversary decor was breathtaking. They captured our love story perfectly.\"",
            testimonial3_name: "— Robert & Linda",
            about_title: "About ADELdecco", about_story_title: "Our Story",
            about_story_p1: "Founded in 2015, Elite Decor began with a simple mission: to transform ordinary spaces into extraordinary experiences. What started as a small passion project has grown into one of the most trusted event decoration companies in the region.",
            about_story_p2: "We believe that every celebration deserves to be remembered. Our team of creative designers, floral specialists, and decor experts work tirelessly to bring your unique vision to life, ensuring every detail reflects your personality and style.",
            mission_title: "Our Mission", mission_text: "To create unforgettable moments through exceptional design and impeccable service.",
            vision_title: "Our Vision", vision_text: "To be the premier event decoration company known for creativity and excellence.",
            team_title: "Meet Our Creative Team", team_role1: "Creative Director", team_exp1: "10+ years of experience",
            team_role2: "Lead Designer", team_exp2: "Specializes in weddings", team_role3: "Floral Specialist", team_exp3: "Certified florist",
            gallery_title: "Our Work Gallery", gallery_sub: "Browse through our portfolio of stunning events",
            filter_all: "All", filter_wedding: "Weddings", filter_party: "Parties", filter_corporate: "Corporate",
            contact_title: "Contact & Book Your Event", contact_sub: "Let's start planning your dream celebration",
            contact_info_title: "Get In Touch", contact_visit: "Visit Us", contact_address: "123 Event Avenue, Downtown, NY 10001",
            contact_call: "Call Us", contact_email: "Email Us", contact_hours: "Business Hours", contact_hours_text: "Mon-Fri: 9am-7pm | Sat: 10am-5pm",
            booking_title: "Request a Booking", placeholder_name: "Full Name", placeholder_email: "Email Address",
            placeholder_phone: "Phone Number", placeholder_message: "Tell us about your vision, theme, and any special requests...",
            event_wedding: "Wedding", event_party: "Party", event_anniversary: "Anniversary", event_corporate: "Corporate Event",
            send_request: "Send Request →", footer_copyright: "© 2025 Elite Decor — Creating Unforgettable Moments",
            thank_you_message: "Thank you {name}! We'll contact you within 24 hours.", error_message: "Please fill name and email."
        },
        rw: {
            nav_home: "Ahabanza", nav_about: "Ibyacu", nav_services: "Serivisi", nav_gallery: "Amashusho", nav_contact: "Twandikire",
            book_now: "Fata Igihe",
            hero_title_span: "Hindura", hero_title_highlight: "Ibintu Byihariye", hero_title_end: "Mu Bintu Byiza",
            hero_sub: "Uburyo bwiza bwo gushushanya ibirori by'ubukwe, ibirori, isabukuru n'ibirori by'amasosiyete. Reka dufashanye kugeza ibyo wifuzije mu buzima.",
            plan_event: "Tangiza Igikorwa →",
            stat_events: "500+", stat_events_label: "Ibirori", stat_satisfaction: "98%", stat_satisfaction_label: "Gushimishwa", stat_years: "10+", stat_years_label: "Imyaka",
            slider_title: "Imirimo Yacu Miziza", slider_sub: "Reba uko duhindura ibirori",
            slide1_title: "Ubukwe Bwiza", slide1_desc: "Ubukwe bwiza hamwe n'indabyo n'umucyo mwiza",
            slide2_title: "Isabukuru", slide2_desc: "Ibirori by'isabukuru bifite amabara meza",
            slide3_title: "Ibirori by'Ama Sosiyete", slide3_desc: "Amarambe meza y'amasosiyete",
            slide4_title: "Isabukuru y'Urukundo", slide4_desc: "Ibirori byiza by'isabukuru",
            services_title: "Serivisi Zacu Nziza", services_sub: "Dukora ibintu bitibagirana hamwe n'uburyo bwacu bwihariye bwo gushushanya",
            service_wedding_title: "Ubukwe", service_wedding_desc: "Muri ADEL Smart Decoration. Twambika Abageni, Dukora Decoration, Dutekera Abageni, Dutekera Ibirori Bitandukanye, Dutekera Ubukwe, Tugira Abatahira, Tugira ba MC.",
            service_wedding_feat1: "Uburyo bw'Umuhango", service_wedding_feat2: "Ibyo Murya", service_wedding_feat3: "Indabyo",
            service_party_title: "Ibirori", service_party_desc: "Dukora Ibirori By'Isabukuru, Ibirori By Bridal Shower, Baby Shower, ......",
            service_party_feat1: "Ibirori bifite Insanganyamatsiko", service_party_feat2: "Ibyuma bya Balloon", service_party_feat3: "Amashusho y'Inyuma",
            service_anniversary_title: "Guteka", service_anniversary_desc: "Dutekera Ibirori Bigiye Bitandukanye `Out Cathering.`",
            service_anniversary_feat1: "Umuco Ny'Rwanda", service_anniversary_feat2: "Ibirori Bitandukanye", service_anniversary_feat3: "Ibyo Kwibuka",
            service_corporate_title: "Ibirori by'Ama Sosiyete", service_corporate_desc: "Amarambe, inama, itangizwa ry'ibicuruzwa hamwe n'ibintu by'amasosiyete.",
            service_corporate_feat1: "Uburyo bwa Stage", service_corporate_feat2: "Ibintu by'Ama Sosiyete", service_corporate_feat3: "Umucyo na AV",
            testimonials_title: "Ibyo Abakiriya Bavuga",
            testimonial1_text: "\"Biratangaje! Bahinduye ubukwe bwacu mu nkuru nziza. Buri kintu cyari neza.\"",
            testimonial1_name: "— Sarah & Michael",
            testimonial2_text: "\"Abanyabwenge, babishoboye, kandi nta nkomyi. Ibirori byacu by'amasosiyete byagenze neza kubera itsinda ryabo.\"",
            testimonial2_name: "— James K., Umukiriya w'Ama Sosiyete",
            testimonial3_text: "\"Ibirori by'imyaka 25 byari bihebuje. Bakunze inkuru y'urukundo rwacu neza.\"",
            testimonial3_name: "— Robert & Linda",
            about_title: "Ibya ADELdecco", about_story_title: "Inkuru Yacu",
            about_story_p1: "Yashingiwe mu 2015, Elite Decor yatangiye n'intego yoroshye: guhindura ibintu bisanzwe mu bintu bidasanzwe. Ibyo byatangiye nk'umushinga muto byakuye kuba rimwe mu masosiyete yizerwa mu gushushanya ibirori muri ako karere.",
            about_story_p2: "Twizera ko buri birori bikwiriye kwibukwa. Itsinda ryacu ry'abashushanyo, indabyo, n'abahanga mu gushushanya bakora cyane kugira ngo bagere ku byo wifuzije, bakareba ko buri kintu kigaragaza umuntu wawe n'uburyo bwawe.",
            mission_title: "Intego Yacu", mission_text: "Gukora ibintu bitibagirana binyuze mu bishushanyo bihagije n'akazi keza.",
            vision_title: "Ibyo Dushaka Kugeraho", vision_text: "Kuba sosiyete ikomeye mu gushushanya ibirori izwi mu bushishozi n'ubwiza.",
            team_title: "Suzuma Itsinda Ryacu", team_role1: "Umuyobozi w'Ubushishozi", team_exp1: "Imyaka 10+ y'uburambe",
            team_role2: "Umushushanyi Mukuru", team_exp2: "Yitwaye mu bukwe", team_role3: "Indabyo", team_exp3: "Impande y'Indabyo",
            gallery_title: "Amashusho Yacu", gallery_sub: "Reba amashusho y'ibirori byiza twakoze",
            filter_all: "Byose", filter_wedding: "Ubukwe", filter_party: "Ibirori", filter_corporate: "Ama Sosiyete",
            contact_title: "Twandikire kandi Utange Igikorwa", contact_sub: "Reka dutangire gutegura ibirori byawe",
            contact_info_title: "Twandikire", contact_visit: "Dusura", contact_address: "MUHANGA-IMBERE-YA-GALLE.",
            contact_call: "Duhamagare", contact_email: "Dutumire Ubutumwa", contact_hours: "Amasaha y'akazi", contact_hours_text: "Day: 7/7-08AM-08PM",
            booking_title: "Saba Igihe", placeholder_name: "Izina Ryuzuye", placeholder_email: "Imeli",
            placeholder_phone: "Nimero ya Telefone", placeholder_message: "Tubwire ibyo ubifuzije, insanganyamatsiko, n'ibyo usaba...",
            event_wedding: "Ubukwe", event_party: "Ibirori", event_anniversary: "Isabukuru", event_corporate: "Ibirori by'Ama Sosiyete",
            send_request: "Ohereza Icyifuzo →", footer_copyright: "© 2025 Elite Decor — Dukora Ibintu Bitibagirana",
            thank_you_message: "Urakoze {name}! Tuzakwandikira mu masaha 24.", error_message: "Nyamara wuzuza izina na imeli."
        }
    };
    
    let currentLang = 'en';
    
    // Gallery Data
    const galleryImages = [
        { category: "wedding", img: "./img/wedding_10.jpg", title_en: "Elegant Wedding Arch", title_rw: "Ubukwe Bwiza" },
        { category: "wedding", img: "./img/wedding_11.jpg", title_en: "Luxury Reception", title_rw: "Ibirori By'Ubukwe" },
        { category: "party", img: "./img/wedding_12.jpg", title_en: "Vibrant Birthday", title_rw: "Isabukuru" },
        { category: "party", img: "./img/wedding_13.jpg", title_en: "Engagement Party", title_rw: "Ibirori by'Urukundo" },
        { category: "corporate", img: "./img/wedding_14.jpg", title_en: "Corporate Gala", title_rw: "Amarambe y'Ama Sosiyete" },
        { category: "wedding", img: "./img/wedding_15.jpg", title_en: "Church Ceremony", title_rw: "Ubukwe mu Itorero" },
        { category: "corporate", img: "./img/wedding_16.jpg", title_en: "Conference Setup", title_rw: "Inama" },
        { category: "party", img: "./img/wedding_17.jpg", title_en: "Anniversary Decor", title_rw: "Isabukuru" }
    ];
    
    let currentFilter = 'all';
    
    function renderGallery() {
        const container = document.getElementById('galleryContainer');
        if (!container) return;
        const filtered = currentFilter === 'all' ? galleryImages : galleryImages.filter(img => img.category === currentFilter);
        const titleKey = currentLang === 'rw' ? 'title_rw' : 'title_en';
        container.innerHTML = filtered.map(img => `<div class="gallery-item"><img src="${img.img}" alt="${img.title_en}" loading="lazy"><div class="gallery-overlay"><h3>${img[titleKey]}</h3></div></div>`).join('');
    }
    
    // Smooth scroll to section
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const headerOffset = 80;
            const elementPosition = section.offsetTop;
            const offsetPosition = elementPosition - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-links a').forEach(link => {
                if (link.getAttribute('data-section') === sectionId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    }
    
    // Intersection Observer for section animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Update active nav based on visible section
                const sectionId = entry.target.getAttribute('id');
                if (sectionId) {
                    document.querySelectorAll('.nav-links a').forEach(link => {
                        if (link.getAttribute('data-section') === sectionId) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections and footer
    document.querySelectorAll('section, footer').forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Update language
    function updateLanguage(lang) {
        currentLang = lang;
        
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    const placeholderKey = element.getAttribute('data-key-placeholder');
                    if (placeholderKey && translations[lang][placeholderKey]) {
                        element.placeholder = translations[lang][placeholderKey];
                    }
                } else if (element.tagName === 'OPTION') {
                    element.textContent = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });
        
        document.querySelectorAll('[data-key-placeholder]').forEach(element => {
            const key = element.getAttribute('data-key-placeholder');
            if (translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });
        
        document.querySelectorAll('select option').forEach(option => {
            const key = option.getAttribute('data-key');
            if (key && translations[lang][key]) {
                option.textContent = translations[lang][key];
            }
        });
        
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        renderGallery();
        localStorage.setItem('preferred_language', lang);
    }
    
    // Event Listeners
    document.querySelectorAll('.nav-links a, .logo, [data-section]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const section = el.getAttribute('data-section');
            if (section) scrollToSection(section);
        });
    });
    
    document.getElementById('bookNowBtn')?.addEventListener('click', () => scrollToSection('contact'));
    
    // Mobile menu toggle
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    menuBtn?.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // Gallery filters
    document.querySelectorAll('.gallery-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.gallery-filter').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            renderGallery();
        });
    });
    
    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            updateLanguage(lang);
        });
    });
    
    // Scroll header effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Show/hide scroll top button
        const scrollBtn = document.getElementById('scrollTopBtn');
        if (window.scrollY > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    // Scroll to top button
    document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Booking form
    const bookingForm = document.getElementById('bookingForm');
    const toast = document.getElementById('toast');
    
    function showMessage(msg, isError = false) {
        toast.style.backgroundColor = isError ? '#b33a3a' : '#2c6e3c';
        toast.innerText = msg;
        toast.style.opacity = '1';
        setTimeout(() => toast.style.opacity = '0', 3000);
    }
    
    bookingForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('bookingName')?.value.trim();
        const email = document.getElementById('bookingEmail')?.value.trim();
        
        if (!name || !email) {
            showMessage(translations[currentLang].error_message, true);
            return;
        }
        
        const thankYouMsg = translations[currentLang].thank_you_message.replace('{name}', name);
        showMessage(thankYouMsg, false);
        bookingForm.reset();
    });
    
    // Load saved language preference
    const savedLang = localStorage.getItem('preferred_language');
    if (savedLang && (savedLang === 'en' || savedLang === 'rw')) {
        updateLanguage(savedLang);
    } else {
        updateLanguage('en');
    }
    
    // Initial render
    renderGallery();
    
    // Trigger initial animation check
    setTimeout(() => {
        document.querySelectorAll('section, footer').forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                section.classList.add('visible');
            }
        });
    }, 100);