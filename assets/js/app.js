/* ==================================================
   PROJECTS APP
   ================================================== */
function app(projects) {
    return {
        currentLang: localStorage.getItem("lang") || "en",
        isDark: localStorage.getItem("theme") === "dark" || (!localStorage.getItem("theme") && window.matchMedia('(prefers-color-scheme: dark)').matches),
        search: '',
        activeFilter: 'All',
        showScroll: false,
        isScrolled: false,
        animKey: 0,
        isUpdating: false,
        _animTimer: null,
        typedText: '',
        _typeTimer: null,
        translations: {
            en: {
                title: "Al Shimbil Khan",
                role: "Software Developer & Toolmaker",
                heroHeading: "Software & Productivity Tools",
                subtitle: "From enterprise ERP platforms and web apps to mobile clients, browser add-ons, and lightweight desktop utilities — every tool is crafted to eliminate repetitive friction and keep your workflow fast, focused, and reliable.",
                toolsLabel: "Products",
                platformsSummary: "Windows · Android · Web · Addons",
                signatureLabel: "Signature Product",
                exploreDetails: "Explore Details",
                contactSales: "Contact for Inquiry",
                heroEyebrow: "Built for everyday productivity",
                heroLead: "Software Crafted for",
                heroTypedPhrases: [
                    "Faster Workflows.",
                    "Modern Businesses.",
                    "Seamless Automation.",
                    "Everyday Speed."
                ],
                statProducts: "Products",
                statPlatforms: "Platforms",
                statOpenSource: "Open Source",
                browseProducts: "Browse Products",
                scrollExplore: "Scroll to explore",
                erpSubline: "Web · Enterprise ERP",
                erpTagline: "One unified, real-time platform to run your entire business — lightweight, scalable, and ready on the cloud.",
                erpModules: [
                    { icon: "bi-cash-coin", label: "Finance" },
                    { icon: "bi-box-seam", label: "Inventory" },
                    { icon: "bi-cart3", label: "Sales" },
                    { icon: "bi-truck", label: "Procurement" },
                    { icon: "bi-people", label: "HR" },
                    { icon: "bi-plus-lg", label: "More" }
                ],
                kpiSales: "Sales",
                kpiOrders: "Orders",
                kpiStock: "Stock",
                searchPlaceholder: "Search projects... (Press /)",
                noResults: "No matching projects found",
                noResultsHint: "Try another keyword or clear your platform filter.",
                resetFilters: "Reset Filters",
                contactInfo: "Contact Info",
                socialLinks: "Social Media",
                myName: "Al Shimbil Khan",
                myCountry: "Bangladesh",
                disclaimer: "Disclaimer: Use these tools at your own risk. The developer is not responsible for any issues.",
                platform: "Platform",
                download: "Download",
                demo: "See Demo",
                github: "GitHub Repo",
                filterAll: "All"
            },
            bn: {
                title: "আল সিমবিল খান",
                role: "সফটওয়্যার ডেভেলপার ও টুলমেকার",
                heroHeading: "সফটওয়্যার ও প্রোডাক্টিভিটি টুলস",
                subtitle: "এন্টারপ্রাইজ ERP প্ল্যাটফর্ম ও ওয়েব অ্যাপ থেকে শুরু করে মোবাইল ক্লায়েন্ট, ব্রাউজার অ্যাডঅন ও হালকা ডেস্কটপ ইউটিলিটি — প্রতিটি টুল তৈরি করা হয়েছে পুনরাবৃত্তিমূলক কাজ কমিয়ে আপনার দৈনন্দিন ওয়ার্কফ্লোকে আরও দ্রুত, সহজ ও নির্ভরযোগ্য করতে।",
                toolsLabel: "টি প্রোডাক্ট",
                platformsSummary: "উইন্ডোজ · অ্যান্ড্রয়েড · ওয়েব · এডঅন",
                signatureLabel: "সিগনেচার প্রোডাক্ট",
                exploreDetails: "বিস্তারিত দেখুন",
                contactSales: "যোগাযোগ করুন",
                heroEyebrow: "দৈনন্দিন প্রোডাক্টিভিটির জন্য তৈরি",
                heroLead: "আধুনিক সফটওয়্যার,",
                heroTypedPhrases: [
                    "দ্রুত কাজের জন্য।",
                    "স্মার্ট ব্যবসার জন্য।",
                    "সহজ অটোমেশনের জন্য।",
                    "দৈনন্দিন প্রোডাক্টিভিটিতে।"
                ],
                statProducts: "প্রোডাক্ট",
                statPlatforms: "প্ল্যাটফর্ম",
                statOpenSource: "ওপেন সোর্স",
                browseProducts: "প্রোডাক্ট দেখুন",
                scrollExplore: "নিচে স্ক্রল করুন",
                erpSubline: "ওয়েব · এন্টারপ্রাইজ ইআরপি",
                erpTagline: "পুরো ব্যবসা পরিচালনার জন্য একটি একীভূত, রিয়েল-টাইম প্ল্যাটফর্ম — হালকা, স্কেলেবল এবং ক্লাউডে প্রস্তুত।",
                erpModules: [
                    { icon: "bi-cash-coin", label: "ফাইন্যান্স" },
                    { icon: "bi-box-seam", label: "ইনভেন্টরি" },
                    { icon: "bi-cart3", label: "সেলস" },
                    { icon: "bi-truck", label: "প্রোকিউরমেন্ট" },
                    { icon: "bi-people", label: "এইচআর" },
                    { icon: "bi-plus-lg", label: "আরও" }
                ],
                kpiSales: "সেলস",
                kpiOrders: "অর্ডার",
                kpiStock: "স্টক",
                searchPlaceholder: "প্রজেক্ট খুঁজুন... (/ চাপুন)",
                noResults: "কোনো প্রজেক্ট পাওয়া যায়নি",
                noResultsHint: "অন্য কোনো শব্দ দিয়ে খুঁজুন অথবা ফিল্টার রিসেট করুন।",
                resetFilters: "ফিল্টার রিসেট",
                contactInfo: "যোগাযোগ",
                socialLinks: "সোশ্যাল মিডিয়া",
                myName: "আল সিমবিল খান",
                myCountry: "বাংলাদেশ",
                disclaimer: "সতর্কতা: নিজের ঝুঁকিতে ব্যবহার করুন। যেকোনো সমস্যার জন্য ডেভেলপার দায়ী থাকবে না।",
                platform: "প্ল্যাটফর্ম",
                download: "ডাউনলোড",
                demo: "ডেমো দেখুন",
                github: "গিটহাব রিপো",
                filterAll: "সবগুলো"
            }
        },
        projects: projects,
        getAppIcon(id) {
            const icons = {
                'office-canteen': {
                    bg: 'rgba(234, 88, 12, 0.12)',
                    color: '#ea580c',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>'
                },
                'simifa-android': {
                    bg: 'rgba(5, 150, 105, 0.12)',
                    color: '#059669',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>'
                },
                'magic-form-filler-chrome-ext': {
                    bg: 'rgba(37, 99, 235, 0.12)',
                    color: '#2563eb',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10"/><path d="M7 13h6"/><path d="m15 17 2 2 4-4"/></svg>'
                },
                'magic-mail-thunderbird-addon': {
                    bg: 'rgba(2, 132, 199, 0.12)',
                    color: '#0284c7',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
                },
                'magic-ai-writer-tb-addon': {
                    bg: 'rgba(99, 102, 241, 0.12)',
                    color: '#6366f1',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>'
                },
                'magic-todo-chrome-ext': {
                    bg: 'rgba(13, 148, 136, 0.12)',
                    color: '#0d9488',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="6" height="6" rx="1"/><path d="m3 17 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg>'
                },
                'win-tweak': {
                    bg: 'rgba(100, 116, 139, 0.14)',
                    color: '#64748b',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 20.66-1-1.73"/><path d="M11 10.27 7 3.34"/><path d="m20.66 17-1.73-1"/><path d="m3.34 7 1.73 1"/><path d="M14 12h8"/><path d="M2 12h2"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m17 3.34-1 1.73"/><path d="m11 13.73-4 6.93"/></svg>'
                },
                'spl-erp-paid': {
                    bg: 'rgba(79, 70, 229, 0.12)',
                    color: '#4f46e5',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>'
                },
                'spl-erp-android': {
                    bg: 'rgba(13, 148, 136, 0.12)',
                    color: '#0d9488',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/><path d="M9 9h6"/><path d="M9 13h4"/></svg>'
                },
                'spl-erp-win': {
                    bg: 'rgba(3, 105, 161, 0.12)',
                    color: '#0369a1',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>'
                },
                'magic-clean': {
                    bg: 'rgba(219, 39, 119, 0.12)',
                    color: '#db2777',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.7 6.3 1.4-1.4a2 2 0 0 1 2.8 0l.2.2a2 2 0 0 1 0 2.8l-1.4 1.4"/><path d="m4 20 8.5-8.5"/><path d="m9.5 11.5 3 3"/><path d="M3 16c0 2.5 2 5 5 5 1.5 0 2.8-.6 3.7-1.5"/></svg>'
                },
                'spl-classic-pos': {
                    bg: 'rgba(14, 116, 144, 0.12)',
                    color: '#0e7490',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10"/><path d="M9 16v4"/><path d="M15 16v4"/><path d="M7 8h4"/><path d="M7 12h2"/><path d="M14 8h3v4h-3z"/></svg>'
                },
                'spl-classic-billing': {
                    bg: 'rgba(16, 185, 129, 0.12)',
                    color: '#059669',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>'
                },
                'pc-runtime': {
                    bg: 'rgba(124, 58, 237, 0.12)',
                    color: '#7c3aed',
                    svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
                }
            };
            return icons[id] || {
                bg: 'rgba(99, 102, 241, 0.12)',
                color: '#6366f1',
                svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>'
            };
        },
        get t() {
            return this.translations[this.currentLang];
        },
        get heroProduct() {
            return this.projects.find(p => p.id === 'spl-erp-paid');
        },
        get openSourceCount() {
            return this.projects.filter(p => p.repo).length;
        },
        get filteredProjects() {
            return this.projects.filter(p => {
                const searchContent = (this.currentLang === 'bn' ?
                    (p.title_bn + p.desc_bn) : (p.title + p.desc)).toLowerCase();
                const matchesSearch = searchContent.includes(this.search.toLowerCase());
                const matchesPlatform = this.activeFilter === 'All' || p.platform.includes(this.activeFilter);
                return matchesSearch && matchesPlatform;
            }).reverse();
        },
        toggleLang() {
            this.currentLang = this.currentLang === 'en' ? 'bn' : 'en';
            localStorage.setItem("lang", this.currentLang);
            document.documentElement.lang = this.currentLang;
            this.startTyping();
        },
        startTyping() {
            clearTimeout(this._typeTimer);
            const phrases = this.t.heroTypedPhrases || [];
            if (!phrases.length) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                this.typedText = phrases[0];
                return;
            }
            let phraseIdx = 0;
            let charIdx = 0;
            let deleting = false;
            const tick = () => {
                const current = phrases[phraseIdx];
                if (!deleting) {
                    charIdx++;
                    this.typedText = current.slice(0, charIdx);
                    if (charIdx === current.length) {
                        deleting = true;
                        this._typeTimer = setTimeout(tick, 1800);
                        return;
                    }
                    this._typeTimer = setTimeout(tick, 68);
                } else {
                    charIdx--;
                    this.typedText = current.slice(0, charIdx);
                    if (charIdx === 0) {
                        deleting = false;
                        phraseIdx = (phraseIdx + 1) % phrases.length;
                        this._typeTimer = setTimeout(tick, 320);
                        return;
                    }
                    this._typeTimer = setTimeout(tick, 38);
                }
            };
            this.typedText = '';
            tick();
        },
        toggleTheme() {
            this.isDark = !this.isDark;
            localStorage.setItem("theme", this.isDark ? "dark" : "light");
            document.documentElement.setAttribute("data-theme", this.isDark ? "dark" : "light");
        },
        getPlatformCount(platform) {
            if (platform === 'All') return this.projects.length;
            return this.projects.filter(p => p.platform.includes(platform)).length;
        },
        setFilter(platform) {
            if (this.activeFilter === platform) return;
            this.isUpdating = true;
            clearTimeout(this._animTimer);
            this._animTimer = setTimeout(() => {
                this.activeFilter = platform;
                this.animKey++;
                this.isUpdating = false;
            }, 110);
        },
        resetFilters() {
            this.isUpdating = true;
            clearTimeout(this._animTimer);
            this._animTimer = setTimeout(() => {
                this.search = '';
                this.activeFilter = 'All';
                this.animKey++;
                this.isUpdating = false;
            }, 110);
        },
        scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        scrollToProducts() {
            const el = document.getElementById('platformFilters');
            if (!el) return;
            const top = el.getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top, behavior: 'smooth' });
        },
        updateScrollState() {
            this.isScrolled = window.innerWidth >= 768 && window.scrollY > 8;
            this.showScroll = window.scrollY > 500;
        },
        init() {
            document.documentElement.lang = this.currentLang;
            document.documentElement.setAttribute("data-theme", this.isDark ? "dark" : "light");
            this.startTyping();
            this.$watch('search', () => {
                clearTimeout(this._animTimer);
                this.isUpdating = true;
                this._animTimer = setTimeout(() => {
                    this.animKey++;
                    this.isUpdating = false;
                }, 120);
            });
            this.updateScrollState();
            window.addEventListener('scroll', () => this.updateScrollState(), { passive: true });
            window.addEventListener('resize', () => this.updateScrollState(), { passive: true });
        }
    }
}
