export const GITHUB = "https://github.com/Marco-Mina-Moris";

export interface ProjectItem {
    slug: string;
    name: string;
    color: string;
    /** Lighter version of color for small text in the dark theme. Only needed when color is under 4.5:1 there. */
    labelColor?: string;
    year: string;
    description: string;
    tech: string[];
    coverImage: string;
    isFreelance?: boolean;
    tag?: string;
    link?: string;
    github?: string;
    objectPosition?: string;
    featured?: boolean;
}

export interface ProjectData extends ProjectItem {
    meshColors: [string, string, string];
    label: string;
    longDescription: string;
    github: string;
    features: string[];
    screenshots: string[];
    featured: boolean;
    isPrivate?: boolean;
    /** Portrait app screenshots (about 9:19.5) shown inside the phone mockup, e.g. /images/projects/<slug>/screens/01.png */
    screens?: string[];
    /** Path to a Flutter Web build that runs live inside the phone mockup, e.g. /demos/<slug>/index.html */
    demoUrl?: string;
    /** Width the live app is laid out at. Default 360; set 390 for apps that cut off their own content at 360. */
    demoWidth?: number;
    /** Status bar / home indicator colors [top, bottom] for live apps without screenshots to sample from. */
    phoneBars?: [string, string];
    /** Shown under the live app, e.g. to say that it runs on sample data. */
    demoNote?: string;
}

export const projects: ProjectData[] = [
    {
        slug: "do-cafe",
        name: "Do. Cafe (DOgo)",
        coverImage: "/images/projects/dogo-banner-v2.png",
        screenshots: ["/images/projects/dogo-banner-v2.png"],
        meshColors: ["rgba(245,158,11,0.8)", "rgba(56,32,8,0.6)", "rgba(245,158,11,0.4)"],
        color: "#F59E0B",
        label: "Food & Beverage · Cafe Ordering",
        year: "2026",
        tag: "Marketopia",
        isPrivate: true,
        featured: false,
        github: "https://github.com/Marco-Mina-Moris/Do-Cafe",
        demoUrl: "/demos/do-cafe/index.html",
        demoWidth: 390,
        screens: ["01-onboarding", "02-home", "03-picks", "04-menu", "05-product"].map((s) => `/images/projects/do-cafe/screens/${s}.webp`),
        objectPosition: "top",
        description: 'Cafe ordering app for "Do. Cafe - Coffee & More" with Takeaway, Dine-in, and Delivery flows, real Laravel/Sanctum backend, wishlist, saved addresses, and Paymob or cash checkout.',
        longDescription: 'Do. Cafe (DOgo) is a flagship mobile ordering application built for "Do. Cafe - Coffee & More", providing a complete digital cafe experience with dedicated Takeaway, Dine-in, and Delivery flows. Engineered with Flutter and Riverpod following Clean Architecture, the app interfaces with a custom Laravel backend secured via Laravel Sanctum. Customers can choose a size where a drink offers more than one, save favorite items to their wishlist, manage multiple delivery addresses, and check out with Paymob (credit card or mobile wallet) or cash. The order history lists past and active orders with their status.',
        tech: ["Flutter", "Riverpod", "Laravel API", "Paymob", "Clean Architecture"],
        features: [
            "Multi-fulfillment ordering: Takeaway, Dine-in table ordering, and doorstep Delivery flows",
            "Size selection for drinks that come in more than one size",
            "Checkout with Paymob (cards and local mobile wallets) or cash",
            "Clean Architecture with Riverpod state management, repository pattern, and immutable models",
            "Address book with typed addresses, wishlist, and order history with order status",
        ],
    },
    {
        slug: "acta-chemical",
        name: "Acta Chemical",
        coverImage: "/images/projects/acta-chemical-banner.png",
        screenshots: ["/images/projects/acta-chemical-banner.png"],
        meshColors: ["rgba(0,180,171,0.8)", "rgba(11,46,43,0.6)", "rgba(0,180,171,0.4)"],
        color: "#00B4AB",
        label: "B2B / B2C E-Commerce · Chemicals",
        year: "2026",
        tag: "Marketopia",
        isPrivate: true,
        featured: false,
        github: "https://github.com/Marco-Mina-Moris/Acta-Chemical",
        demoUrl: "/demos/acta-chemical/index.html",
        objectPosition: "top",
        description: "E-commerce app for a chemicals company with 4 product sections (industrial chemicals, laboratory chemicals, acids, alkalis), real Laravel/Sanctum backend, multiple payment methods, downloadable product booklets.",
        longDescription: "Acta Chemical is an enterprise-grade mobile e-commerce application developed for a chemical manufacturing and distribution company. The platform organizes its products into four sections: industrial chemicals, laboratory chemicals, acids, and alkalis. Built using Flutter and structured with Clean Architecture, the app connects to a RESTful Laravel API with Sanctum token authentication. Users and businesses can explore chemical specs, read a text preview of each product booklet, download the full PDF to open in another app, and check out by card or cash on delivery. Advanced multi-criteria search and category filtering allow clients to locate specialized chemical compounds rapidly.",
        tech: ["Flutter", "Laravel API", "E-commerce", "Clean Architecture"],
        features: [
            "Structured catalog across 4 product sections with technical specs",
            "Product booklets with a text preview in the app and a PDF download",
            "Checkout by card or cash on delivery",
            "Clean Architecture separation: data sources, repositories, use cases, and reactive presentation layer",
            "Catalog loaded from the Laravel backend, with automatic cart totals",
        ],
    },
    {
        slug: "bright-star",
        name: "Bright Star",
        coverImage: "/images/projects/brightstar-banner-v2.png",
        screenshots: ["/images/projects/brightstar-banner-v2.png"],
        meshColors: ["rgba(14,165,233,0.8)", "rgba(8,47,73,0.6)", "rgba(14,165,233,0.4)"],
        color: "#0EA5E9",
        label: "Medical Supplies & Equipment",
        year: "2026",
        tag: "Marketopia",
        isPrivate: true,
        featured: false,
        github: "https://github.com/Marco-Mina-Moris/Bright-Star",
        demoUrl: "/demos/bright-star/index.html",
        screens: ["01-home", "02-highlights", "03-collections", "04-catalog", "05-product", "06-about"].map((s) => `/images/projects/bright-star/screens/${s}.webp`),
        objectPosition: "top",
        description: "Medical equipment & supplies e-commerce app replicating client branding, Riverpod state management, repository-pattern architecture, WhatsApp-based ordering.",
        longDescription: "Bright Star is a modern medical supplies and clinical equipment e-commerce application designed to streamline procurement for clinics, hospitals, and healthcare professionals. Faithfully reflecting the client's corporate visual identity, the app features an intuitive medical catalog with high-resolution imagery, technical parameters, and inventory availability indicators. The application is built using Flutter and Riverpod with the repository pattern. To align with localized medical sales workflows in Egypt and the MENA region, quotations and orders go through WhatsApp: each product has a button that opens a pre-filled message about it to the sales team.",
        tech: ["Flutter", "Riverpod", "Repository Pattern", "WhatsApp"],
        features: [
            "Comprehensive medical equipment catalog with categories, search, and detailed technical specifications",
            "WhatsApp ordering with a pre-filled message for one product at a time",
            "Scalable Riverpod state management implementing repository pattern for robust data flow",
            "Client branding replication with medical-grade UI, micro-animations, and responsive layouts",
        ],
    },
    {
        slug: "daniella",
        name: "Daniella",
        coverImage: "/images/projects/daniella-banner.png",
        screenshots: ["/images/projects/daniella-banner.png"],
        meshColors: ["rgba(251,113,133,0.8)", "rgba(63,14,30,0.6)", "rgba(251,113,133,0.4)"],
        color: "#FB7185",
        label: "Luxury Fashion · E-Commerce",
        year: "2026",
        tag: "Marketopia",
        isPrivate: true,
        featured: false,
        github: "https://github.com/Marco-Mina-Moris/Daniella",
        demoUrl: "/demos/daniella/index.html",
        screens: ["01-home", "02-collections", "03-shop", "04-product", "05-story"].map((s) => `/images/projects/daniella/screens/${s}.webp`),
        objectPosition: "top",
        description: "Luxury swimwear/beach fashion e-commerce app, bilingual AR/EN, native-app-feel UI with polished navigation and motion.",
        longDescription: "Daniella is an elegant, high-fashion mobile shopping application crafted for a luxury swimwear and resort beachwear brand. Designed to deliver an editorial, magazine-like experience, the app emphasizes fluid motion, hero visual storytelling, and bespoke transitions that rival top native fashion apps. It provides full bilingual support in Arabic and English with seamless, real-time RTL/LTR layout mirroring and custom typography. Shoppers can explore featured collections, browse by category and sort the results, view product photo galleries, and save items to a wishlist. Built with Flutter, Daniella demonstrates top-tier craftsmanship in UI Polish, micro-interactions, and visual elegance.",
        tech: ["Flutter", "E-commerce", "Bilingual", "UI Polish"],
        features: [
            "Full Arabic and English bilingual interface with bidirectional layout adaptation (RTL/LTR)",
            "Editorial fashion UI with featured collections, photo galleries, and immersive animations",
            "Size and color selector on product pages",
            "Wishlist for saving favorite items",
            "Silky-smooth navigation flow with custom page route transitions and interactive micro-interactions",
        ],
    },
    {
        slug: "tarwiqa",
        name: "ترويقة (Tarwiqa)",
        coverImage: "/images/projects/tarwiqa-banner-v2.png",
        screenshots: ["/images/projects/tarwiqa-banner-v2.png"],
        meshColors: ["rgba(16,185,129,0.8)", "rgba(6,78,59,0.6)", "rgba(16,185,129,0.4)"],
        color: "#10B981",
        label: "On-Demand Services · Booking",
        year: "2026",
        tag: "Marketopia",
        isPrivate: true,
        featured: false,
        github: "https://github.com/Marco-Mina-Moris/Tarwiqa",
        demoUrl: "/demos/tarwiqa/index.html",
        screens: ["01-login", "02-register", "03-reset-password"].map((s) => `/images/projects/tarwiqa/screens/${s}.webp`),
        objectPosition: "top",
        description: "Home cleaning service booking app for Alexandria (Arabic RTL), built from 20+ UI mockups, real Laravel API for auth/catalog/orders.",
        longDescription: "ترويقة (Tarwiqa) is an on-demand residential and commercial cleaning service booking application tailor-made for the Alexandria market. Built with an Arabic-first mindset and native RTL layout fidelity, the app was translated into pixel-perfect Flutter code from over 20 detailed UI/UX mockups. Connected to a production Laravel REST API, Tarwiqa handles complete customer authentication, dynamic service catalog browsing (including deep cleaning and post-renovation), choosing a date and time, and a notes field for special requests. Customer service confirms each booking by phone, and customers can check the status of their orders, from under review to completed.",
        tech: ["Flutter", "Laravel API", "RTL", "Booking"],
        features: [
            "Native Arabic RTL interface engineered with pixel-perfect accuracy from 20+ design mockups",
            "Service booking, including deep cleaning and post-renovation cleaning",
            "Real Laravel REST API integration for user auth, service catalogs, and orders",
            "Date and time selection, with bookings confirmed by customer service",
            "Order status from under review to completed, and a customer service message form",
        ],
    },
    {
        slug: "easy-math",
        name: "Easy Math for Kids",
        coverImage: "/images/projects/easymath-banner.png",
        screenshots: ["/images/projects/easymath-banner.png"],
        meshColors: ["rgba(168,85,247,0.8)", "rgba(46,16,101,0.6)", "rgba(168,85,247,0.4)"],
        color: "#A855F7",
        label: "EdTech · Mental Math & Soroban",
        year: "2026",
        tag: "Marketopia",
        isPrivate: true,
        featured: false,
        github: "https://github.com/Marco-Mina-Moris/Easy-Math",
        demoUrl: "/demos/easy-math/index.html",
        screens: ["01-language", "02-profile", "03-goal", "04-adventure", "05-lesson", "06-abacus-lab", "07-flash-anzan"].map((s) => `/images/projects/easy-math/screens/${s}.webp`),
        objectPosition: "top",
        description: "Kids' mental math/abacus learning app with interactive Soroban widget, Flash Anzan drills, gamification, parent analytics dashboard, bilingual AR/EN.",
        longDescription: "Easy Math for Kids is an interactive mental arithmetic and Japanese Soroban abacus learning platform designed to make math intuitive and thrilling for young learners. Featuring a custom-built, physics-responsive virtual Soroban abacus widget, children learn calculation techniques through tactile bead manipulation, visual feedback, and step-by-step interactive tutorials. The application includes Flash Anzan speed training modules that flash numbers at customizable intervals to build mental visualization prowess. Built with Flutter, Riverpod, and Hive for high-speed local data persistence, the platform incorporates a gamification system with experience points, reward badges, and streak tracking. Parents and educators have access to a dedicated analytics dashboard visualizing accuracy trends, calculation speed, and mastery milestones.",
        tech: ["Flutter", "Riverpod", "Hive", "Gamification", "Bilingual"],
        features: [
            "Custom interactive virtual Soroban abacus widget with realistic touch and haptic feedback",
            "Flash Anzan mental math training drills with customizable digit counts and speed intervals",
            "Comprehensive gamification system with XP progression, milestone badges, and streak mechanics",
            "Parent & educator analytics dashboard tracking accuracy curves, speed metrics, and problem areas",
            "Bilingual AR/EN support, simple click and alert sounds, and progress saved on the device with Hive",
        ],
    },
    {
        slug: "murshid",
        phoneBars: ["#023567", "#F8F9FA"],
        demoUrl: "/demos/murshid/index.html",
        demoWidth: 390,
        coverImage: "/images/projects/murshid-v2.png",
        screenshots: [
            "/images/projects/screenshots/murshid.png",
        ],
        meshColors: ["rgba(37,99,235,0.8)", "rgba(11,30,60,0.6)", "rgba(59,130,246,0.4)"],
        color: "#2563EB", labelColor: "#3B82F6", label: "Education & Scheduling", year: "2026", name: "Murshid (مُرشد)",
        isFreelance: true,
        objectPosition: "top",
        description: "University scheduling & guidance app with bilingual AR/EN support, real-time professor alerts, Supabase backend, and MVVM architecture using Flutter & GetX.",
        longDescription: "Murshid (مُرشد) is a comprehensive university scheduling and guidance application built with Flutter, designed to streamline academic life for both students and professors. The app features a robust bilingual (Arabic/English) interface with full RTL support, real-time notifications scoped to enrolled courses via Supabase Realtime, and a clean MVVM architecture with GetX for state management. Students can view their weekly schedules, receive course-specific alerts from professors, and manage their enrolled courses. Professors can broadcast targeted notifications to their students and manage lecture schedules. The app uses Hive for local caching and SharedPreferences for persistent language settings.",
        tech: ["Flutter", "GetX", "Supabase", "Hive", "MVVM", "Localization"],
        featured: true, github: GITHUB,
        features: [
            "Full Arabic/English bilingual interface with dynamic RTL/LTR switching",
            "Real-time course-specific notifications from professors to enrolled students only",
            "Student & Professor role-based authentication with Supabase Auth",
            "Weekly schedule view with day-based tabs and room/time details",
            "MVVM feature-based architecture with GetX state management",
        ],
    },
    {
        slug: "scorepulse",
        phoneBars: ["#0D1B2A", "#0C1927"],
        demoUrl: "/demos/scorepulse/index.html",
        demoWidth: 390,
        demoNote: "This demo runs on sample data, not live scores.",
        coverImage: "/images/projects/scorepulse.png",
        screenshots: [
            "/images/projects/screenshots/scorepulse-v2.png",
        ],
        meshColors: ["rgba(0,168,255,0.8)", "rgba(30,58,95,0.6)", "rgba(0,168,255,0.4)"],
        color: "#00A8FF", label: "Sports & Live Scores", year: "2026", name: "ScorePulse",
        description: "Real-time football scores app with dual-API architecture (365Scores + API-Football). Features live scores, match details, and standings with smooth UI.",
        longDescription: "ScorePulse is a real-time football scores application built with Flutter, featuring a sophisticated dual-API architecture that combines 365Scores and API-Football for comprehensive coverage. The app delivers live scores, detailed match information, league standings, and team statistics with a buttery-smooth UI. Built following Clean Architecture principles with Cubit for state management and Dio for efficient network requests, ScorePulse provides football fans with an immersive, real-time experience.",
        tech: ["Flutter", "REST API", "Cubit", "Dio", "Clean Architecture"],
        featured: true, github: GITHUB,
        features: [
            "Live scores that refresh automatically every minute",
            "Dual-API architecture (365Scores + API-Football) for comprehensive data coverage",
            "Detailed match view with lineups, statistics, and events timeline",
            "League standings with full season statistics and team rankings",
            "Smooth animations and transitions for premium user experience",
        ],
    },
    {
        slug: "food-delivery",
        demoUrl: "/demos/food-delivery/index.html",
        demoWidth: 390,
        coverImage: "/images/projects/food-delivery-v2.png",
        screenshots: [
            "/images/projects/screenshots/food-delivery-v2.png",
        ],
        meshColors: ["rgba(255,107,53,0.8)", "rgba(74,30,0,0.6)", "rgba(255,107,53,0.4)"],
        color: "#FF6B35", label: "Food & Delivery", year: "2025", name: "Food Delivery App",
        description: "Flutter food ordering app with Firebase Auth (Email, Google), restaurant and category browsing, and a cart. Built with MVVM & Dio.",
        longDescription: "A food ordering application built with Flutter, covering the flow from browsing restaurants and categories to filling a cart. Sign-in uses Firebase Authentication with email or Google. The payment, order history, and tracking screens are UI prototypes. Following the MVVM architectural pattern with Dio for API communication, the app ensures clean code separation and maintainability.",
        tech: ["Flutter", "Firebase", "Google Maps", "Dio", "Cubit", "MVVM"],
        featured: false, github: GITHUB,
        features: [
            "Email and Google sign-in with Firebase Authentication",
            "Order tracking screen on Google Maps (UI prototype)",
            "Payment screen with a choice of methods (UI prototype)",
            "Restaurant and category browsing",
            "Order history screen (UI prototype)",
        ],
    },
    {
        slug: "shoply",
        coverImage: "/images/projects/shoply-v2.png",
        screenshots: [
            "/images/projects/screenshots/shoply.png",
        ],
        meshColors: ["rgba(255,140,0,0.8)", "rgba(61,34,0,0.6)", "rgba(255,140,0,0.4)"],
        color: "#FF8C00", label: "E-Commerce", year: "2025", name: "Shoply",
        description: "E-commerce app with a product catalog, shopping cart, and user accounts, built with a REST API and Cubit state management.",
        longDescription: "Shoply is an e-commerce application built with Flutter. Shoppers can sign in, browse products by category, fill a cart with running totals, and manage their profile. The app utilizes Cubit for predictable state management and communicates with a REST API backend.",
        tech: ["Flutter", "REST API", "Cubit"],
        featured: false, github: GITHUB,
        demoUrl: "/demos/shoply/index.html",
        screens: ["01-home", "02-cart", "03-favorites", "04-profile"].map((s) => `/images/projects/shoply/screens/${s}.webp`),
        features: [
            "Product catalog with categories",
            "Shopping cart with quantity management and price calculation",
            "User authentication and profile management",
            "Cubit state management",
        ],
    },
    {
        slug: "evently",
        demoUrl: "/demos/evently/index.html",
        demoWidth: 390,
        coverImage: "/images/projects/evently-v2.png",
        screenshots: [
            "/images/projects/screenshots/evently-v2.png",
        ],
        meshColors: ["rgba(74,123,247,0.8)", "rgba(26,43,95,0.6)", "rgba(74,123,247,0.4)"],
        color: "#4A7BF7", label: "Productivity", year: "2025", name: "Evently Planning",
        description: "Event scheduler with Firebase, light/dark modes, and an Arabic/English switch that covers part of the interface.",
        longDescription: "Evently Planning is a productivity-focused event scheduling application built with Flutter and Firebase. Users create events and set their dates with a date picker. The app has an Arabic/English language switch, with Arabic covering part of the interface so far, and includes both light and dark theme modes. With Firebase as the backend, users can sync their events across devices.",
        tech: ["Flutter", "Firebase", "Provider", "Localization"],
        featured: false, github: GITHUB,
        features: [
            "Event scheduling with a date picker",
            "Arabic/English language switch, with Arabic covering part of the interface",
            "Light and dark theme modes with smooth transitions",
            "Firebase cloud sync for cross-device event management",
        ],
    },
    {
        slug: "news",
        coverImage: "/images/projects/news-v2.png",
        screenshots: [
            "/images/projects/screenshots/news-v2.png",
        ],
        meshColors: ["rgba(124,58,237,0.8)", "rgba(30,20,60,0.6)", "rgba(167,139,250,0.4)"],
        color: "#A78BFA", label: "News", year: "2025", name: "News App",
        description: "Global news app built with Flutter & Dart, using the HTTP package to fetch headlines via API and browse them by category and source.",
        longDescription: "A clean and efficient global news application built with Flutter and Dart that aggregates news from multiple sources via REST API. The app uses the HTTP package for network communication and allows users to browse headlines by category and switch between the sources in each one. The minimalist design focuses on readability and quick access to the latest news.",
        tech: ["Flutter", "Dart", "HTTP", "REST API"],
        featured: false, github: "https://github.com/Marco-Mina-Moris/News.git",
        demoUrl: "/demos/news/index.html",
        demoWidth: 390,
        demoNote: "Sample articles, not real news.",
        screens: ["01-home", "02-sports-sample", "03-menu"].map((s) => `/images/projects/news/screens/${s}.webp`),
        features: [
            "News aggregation from multiple global sources via REST API",
            "Category-based news browsing",
            "Article cards with photo, headline, author, and publish time",
            "Clean, distraction-free reading experience",
        ],
    },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
    return projects.find(p => p.slug === slug);
}

export function getOtherProjects(slug: string): ProjectData[] {
    return projects.filter(p => p.slug !== slug);
}

export const clientProjects: ProjectData[] = projects.filter(p => p.tag === "Marketopia");

