/* ==================================================
   PROJECTS APP
   ================================================== */
function app(projects) {
    return {
        currentLang: localStorage.getItem("lang") || "en",
        isDark: localStorage.getItem("theme") === "dark" || (!localStorage.getItem("theme") && window.matchMedia('(prefers-color-scheme: dark)').matches),
        search: '',
        activeFilter: 'All',
        activeTags: [],
        tagMatchMode: 'any',
        showTagFilter: false,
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
                statMarketplace: "Marketplace Approved",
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
                filterAll: "All",
                filterPC: "PC",
                filterSmartphone: "Smartphone",
                filterOpenSource: "Open Source",
                filterPaid: "Paid",
                filterMarketplace: "Marketplace",
                labelFree: "Free",
                labelPaid: "Paid",
                filterByTag: "Filter by tag",
                filterByTagTitle: "Filter by Tag",
                clearTag: "Clear",
                matchAny: "Any",
                matchAll: "All"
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
                statMarketplace: "মার্কেটপ্লেস অনুমোদিত",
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
                filterAll: "সবগুলো",
                filterPC: "পিসি",
                filterSmartphone: "স্মার্টফোন",
                filterOpenSource: "ওপেন সোর্স",
                filterPaid: "পেইড",
                filterMarketplace: "মার্কেটপ্লেস",
                labelFree: "ফ্রি",
                labelPaid: "পেইড",
                filterByTag: "ট্যাগ দিয়ে ফিল্টার করুন",
                filterByTagTitle: "ট্যাগ অনুযায়ী ফিল্টার",
                clearTag: "মুছুন",
                matchAny: "যেকোনোটি",
                matchAll: "সবগুলো"
            }
        },
        projects: projects,
        getAppIcon(id) {
            return appIcons[id] || defaultAppIcon;
        },
        get t() {
            return this.translations[this.currentLang];
        },
        get heroProduct() {
            return this.projects.find(p => p.id === 'spl-erp-paid');
        },
        get openSourceCount() {
            return this.getPlatformCount('OpenSource');
        },
        get marketplaceCount() {
            return this.getPlatformCount('Marketplace');
        },
        matchesFilter(project, filter) {
            if (filter === 'All') return true;
            if (filter === 'Marketplace') return Boolean(project.marketplace);
            if (filter === 'OpenSource') return Boolean(project.repo);
            if (filter === 'Paid') return Boolean(project.paid);
            if (filter === 'PC') {
                const pcPlatforms = new Set(['windows', 'macos', 'mac', 'linux', 'pc', 'desktop']);
                return project.platform.some(p => pcPlatforms.has(String(p).toLowerCase()));
            }
            if (filter === 'Smartphone') {
                const mobilePlatforms = new Set(['android', 'ios', 'smartphone', 'mobile']);
                return project.platform.some(p => mobilePlatforms.has(String(p).toLowerCase()));
            }
            return project.platform.includes(filter);
        },
        getFilterLabel(filter) {
            if (filter === 'All') return this.t.filterAll;
            if (filter === 'PC') return this.t.filterPC;
            if (filter === 'Smartphone') return this.t.filterSmartphone;
            if (filter === 'OpenSource') return this.t.filterOpenSource;
            if (filter === 'Paid') return this.t.filterPaid;
            if (filter === 'Marketplace') return this.t.filterMarketplace;
            return filter;
        },
        get tagOptions() {
            const counts = new Map();
            const scoped = this.projects.filter(p => this.matchesFilter(p, this.activeFilter));
            this.projects.forEach(p => {
                (p.tags || []).forEach(tag => {
                    if (!counts.has(tag)) counts.set(tag, 0);
                });
            });
            scoped.forEach(p => {
                (p.tags || []).forEach(tag => {
                    counts.set(tag, (counts.get(tag) || 0) + 1);
                });
            });
            return Array.from(counts.entries())
                .map(([tag, count]) => ({ tag, count }))
                .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
        },
        get filteredProjects() {
            const query = this.search.toLowerCase();
            return this.projects.filter(p => {
                const searchContent = ((this.currentLang === 'bn' ?
                    (p.title_bn + p.desc_bn) : (p.title + p.desc)) + ' ' + (p.marketplace || '')).toLowerCase();
                const projectTags = Array.isArray(p.tags) ? p.tags : [];
                const matchesTags = this.activeTags.length === 0 || (
                    this.tagMatchMode === 'all'
                        ? this.activeTags.every(tag => projectTags.includes(tag))
                        : this.activeTags.some(tag => projectTags.includes(tag))
                );
                return searchContent.includes(query) && this.matchesFilter(p, this.activeFilter) && matchesTags;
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
            return this.projects.filter(p => this.matchesFilter(p, platform)).length;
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
        toggleTag(tag) {
            const nextTags = this.activeTags.includes(tag)
                ? this.activeTags.filter(t => t !== tag)
                : [...this.activeTags, tag];
            this.isUpdating = true;
            clearTimeout(this._animTimer);
            this._animTimer = setTimeout(() => {
                this.activeTags = nextTags;
                this.animKey++;
                this.isUpdating = false;
            }, 110);
        },
        clearTags() {
            if (!this.activeTags.length) return;
            this.isUpdating = true;
            clearTimeout(this._animTimer);
            this._animTimer = setTimeout(() => {
                this.activeTags = [];
                this.animKey++;
                this.isUpdating = false;
            }, 110);
        },
        setTagMatchMode(mode) {
            if (this.tagMatchMode === mode) return;
            this.tagMatchMode = mode;
            if (!this.activeTags.length) return;
            this.isUpdating = true;
            clearTimeout(this._animTimer);
            this._animTimer = setTimeout(() => {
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
                this.activeTags = [];
                this.showTagFilter = false;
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
