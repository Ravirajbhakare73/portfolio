import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BookOpen,
  BriefcaseBusiness, Check, ChevronDown, ChevronLeft,
  ChevronRight, Code2, Cpu, FileText, Github, GraduationCap,
  Linkedin, Mail, Menu, Microscope, Moon, Network,
  ShieldCheck, Sparkles, Sun, X
} from "lucide-react";

const email = "ravirajbhakare734@gmail.com";
const github = "https://github.com/Ravirajbhakare73";
const linkedin = "https://linkedin.com/in/raviraj-bhakare-56082a311";

const nav = [
  ["About", "about"],
  ["Education", "education"],
  ["Research", "research"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Publications", "publications"],
  ["Experience", "experience"],
  ["Achievements", "achievements"],
  ["Contact", "contact"]
];

const projects = [
  {
    n: "01",
    mark: "DF",
    type: "Research Project",
    title: "Deepfake Detection using StyleGAN2-ADA and CNN with Memory Recall Mechanism",
    desc: "An image-forensics project exploring deepfake detection through StyleGAN2-ADA-related features, CNN-based classification and a memory-recall approach.",
    tags: ["Python", "PyTorch", "OpenCV", "CNN", "Streamlit"],
    url: "https://github.com/Ravirajbhakare73/Deepfake-Detection-with-Memory-Recall"
  },
  {
    n: "02",
    mark: "AD",
    title: "AI-Powered Automotive Defect Inspection",
    type: "Applied AI · Quality analysis",
    desc: "A computer-vision project focused on automated visual inspection and defect analysis in an automotive quality-control context.",
    tags: ["Python", "Computer Vision", "Machine Learning"],
    url: "https://github.com/Ravirajbhakare73/AI-Powered-Automotive-Defect-Inspection-Quality-Analysis-System/tree/main"
  },
  {
    n: "03",
    mark: "RAG",
    title: "Research Paper Assistant",
    type: "Generative AI · Retrieval-augmented generation",
    desc: "A research-assistance application designed to work with academic papers using retrieval-augmented generation and document embeddings.",
    tags: ["Python", "LangChain", "FAISS", "Hugging Face", "Gemini"],
    url: "https://github.com/Ravirajbhakare73/research-assistant-rag/tree/main"
  },
  {
    n: "04",
    mark: "AI",
    title: "Single-Agent AI",
    type: "Artificial intelligence · Agent system",
    desc: "An exploratory project focused on the implementation and behaviour of a single-agent AI workflow.",
    tags: ["Python", "AI"],
    url: "https://github.com/Ravirajbhakare73/Single-agent-ai"
  },
  {
    n: "05",
    mark: "DATA",
    title: "Vendor Performance Analytics",
    type: "Data analytics · Business intelligence",
    desc: "A data-analysis workflow for examining vendor performance, preparing data and presenting operational indicators.",
    tags: ["Python", "PostgreSQL", "ETL", "Power BI"],
    url: "https://github.com/Ravirajbhakare73/Vendor-Performance-Analytics"
  },
  {
    n: "06",
    mark: "MKT",
    title: "Marketing Campaign Analysis",
    type: "Data analytics · Campaign evaluation",
    desc: "An analytical project comparing digital campaign performance and exploring measures such as cost per click and campaign outcomes.",
    tags: ["Python", "EDA", "Regression", "A/B Testing"],
    url: "https://github.com/Ravirajbhakare73/Market-campaign-analysis"
  }
];


const skillGroups = [
  {
    title: "Programming & Development",
    icon: Code2,
    items: ["Python", "C", "C++", "SQL", "Git", "FastAPI"]
  },
  {
    title: "AI & Machine Learning",
    icon: Sparkles,
    items: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "CNNs",
      "RAG",
      "Agentic AI",
      "AI Agents",
      "LangChain",
      "Pytorch",
      "Tensorflow",
      "Keras"
    ]
  },
  {
    title: "Computer Vision",
    icon: Cpu,
    items: [
      "OpenCV",
      "YOLO",
      "Image Processing",
      "Visual Recognition"
    ]
  },
  {
    title: "Data & Cloud Technologies",
    icon: Network,
    items: [
      "MySQL",
      "SQLite",
      "PostgreSQL",
      "ChromaDB",
      "FAISS",
      "Pinecone",
      "Power BI",
      "AWS Fundamentals",
      "Cloud Architecture",
      "AWS Cloud Services"
    ]
  }
];


const certs = [
  "AWS Cloud Practitioner",
  "Generative AI — Microsoft / LinkedIn",
  "TATA AI Fundamentals",
  "AI/ML Geo Data Analytics — IIRS / ISRO",
  "IBM SkillsBuild — Data Fundamentals",
  "HP LIFE — Data Science & Analytics",
  "EY AI Skills Passport"
];

const translations = {
  en: {
    about: "About",
    education: "Education",
    research: "Research",
    skills: "Skills",
    projects: "Projects",
    publications: "Publications",
    experience: "Experience",
    achievements: "Achievements",
    contact: "Contact",
    getInTouch: "Get in touch",
    open: "OPEN TO ACADEMIC & RESEARCH OPPORTUNITIES",
    heroTitle: "Engineering ideas into meaningful solutions.",
    heroRole: "Computer Engineer | AI & Machine Learning | Software Development",
    heroDesc: "I enjoy exploring technology, developing practical applications, and applying engineering concepts to solve real-world problems.",
    explore: "Explore my work",
    cv: "View curriculum vitae",
    aboutTitle: "A little about my journey.",
    eduTitle: "Academic foundation.",
    researchTitle: "Questions worth exploring.",
    skillsTitle: "Tools I have worked with.",
    projectsTitle: "From concepts to implementation.",
    pubsTitle: "Research and scholarly work.",
    expTitle: "Learning through experience.",
    achTitle: "Merits & Awards.",
    contactTitle: "Let's connect around ideas and opportunities.",
    prev: "Previous image",
    next: "Next image",
    all: "View all projects",
    featured: "Show featured projects",
    rights: "All rights reserved."
  },

  de: {
    about: "Über mich",
    education: "Ausbildung",
    research: "Forschung",
    skills: "Fähigkeiten",
    projects: "Projekte",
    publications: "Publikationen",
    experience: "Erfahrung",
    achievements: "Auszeichnungen",
    contact: "Kontakt",
    getInTouch: "Kontakt aufnehmen",
    open: "OFFEN FÜR AKADEMISCHE UND FORSCHUNGSBEZOGENE MÖGLICHKEITEN",
    heroTitle: "Technische Ideen in sinnvolle Lösungen verwandeln.",
    heroRole: "Computer Engineer | KI und maschinelles Lernen | Softwareentwicklung",
    heroDesc: "Ich beschäftige mich gerne mit Technologie, entwickle praktische Anwendungen und nutze technische Konzepte zur Lösung realer Probleme.",
    explore: "Projekte ansehen",
    cv: "Lebenslauf ansehen",
    aboutTitle: "Ein Einblick in meinen Werdegang.",
    eduTitle: "Akademische Grundlage.",
    researchTitle: "Fragen, die es zu erforschen lohnt.",
    skillsTitle: "Technologien, mit denen ich gearbeitet habe.",
    projectsTitle: "Von Konzepten zur Umsetzung.",
    pubsTitle: "Forschung und wissenschaftliche Arbeit.",
    expTitle: "Lernen durch Erfahrung.",
    achTitle: "Erfolge und Anerkennung.",
    contactTitle: "Austausch über Ideen und Möglichkeiten.",
    prev: "Vorheriges Bild",
    next: "Nächstes Bild",
    all: "Alle Projekte ansehen",
    featured: "Ausgewählte Projekte anzeigen",
    rights: "Alle Rechte vorbehalten."
  },

  it: {
    about: "Chi sono",
    education: "Formazione",
    research: "Ricerca",
    skills: "Competenze",
    projects: "Progetti",
    publications: "Pubblicazioni",
    experience: "Esperienza",
    achievements: "Riconoscimenti",
    contact: "Contatti",
    getInTouch: "Contattami",
    open: "DISPONIBILE PER OPPORTUNITÀ ACCADEMICHE E DI RICERCA",
    heroTitle: "Trasformare idee ingegneristiche in soluzioni concrete.",
    heroRole: "Ingegnere informatico | IA e machine learning | Sviluppo software",
    heroDesc: "Mi piace esplorare la tecnologia, sviluppare applicazioni pratiche e applicare concetti ingegneristici per risolvere problemi reali.",
    explore: "Esplora i progetti",
    cv: "Visualizza il curriculum",
    aboutTitle: "Il mio percorso.",
    eduTitle: "Fondamenta accademiche.",
    researchTitle: "Temi da approfondire.",
    skillsTitle: "Tecnologie utilizzate.",
    projectsTitle: "Dai concetti alla realizzazione.",
    pubsTitle: "Ricerca e attività scientifica.",
    expTitle: "Imparare attraverso l'esperienza.",
    achTitle: "Traguardi e riconoscimenti.",
    contactTitle: "Parliamo di idee e opportunità.",
    prev: "Immagine precedente",
    next: "Immagine successiva",
    all: "Mostra tutti i progetti",
    featured: "Mostra i progetti principali",
    rights: "Tutti i diritti riservati."
  },

  fr: {
    about: "À propos",
    education: "Formation",
    research: "Recherche",
    skills: "Compétences",
    projects: "Projets",
    publications: "Publications",
    experience: "Expérience",
    achievements: "Distinctions",
    contact: "Contact",
    getInTouch: "Me contacter",
    open: "OUVERT AUX OPPORTUNITÉS ACADÉMIQUES ET DE RECHERCHE",
    heroTitle: "Transformer des idées d'ingénierie en solutions utiles.",
    heroRole: "Ingénieur informatique | IA et apprentissage automatique | Développement logiciel",
    heroDesc: "J'aime explorer la technologie, développer des applications pratiques et appliquer des concepts d'ingénierie pour résoudre des problèmes concrets.",
    explore: "Découvrir mes projets",
    cv: "Voir le CV",
    aboutTitle: "Mon parcours.",
    eduTitle: "Fondements académiques.",
    researchTitle: "Des sujets à approfondir.",
    skillsTitle: "Technologies utilisées.",
    projectsTitle: "Des concepts à la réalisation.",
    pubsTitle: "Recherche et travaux scientifiques.",
    expTitle: "Apprendre par l'expérience.",
    achTitle: "Réalisations et distinctions.",
    contactTitle: "Échangeons autour d'idées et d'opportunités.",
    prev: "Image précédente",
    next: "Image suivante",
    all: "Voir tous les projets",
    featured: "Voir les projets principaux",
    rights: "Tous droits réservés."
  },

  hi: {
    about: "मेरे बारे में",
    education: "शिक्षा",
    research: "अनुसंधान",
    skills: "कौशल",
    projects: "परियोजनाएँ",
    publications: "प्रकाशन",
    experience: "अनुभव",
    achievements: "उपलब्धियाँ",
    contact: "संपर्क",
    getInTouch: "संपर्क करें",
    open: "शैक्षणिक और अनुसंधान अवसरों के लिए उपलब्ध",
    heroTitle: "इंजीनियरिंग विचारों को उपयोगी समाधानों में बदलना।",
    heroRole: "कंप्यूटर इंजीनियर | AI और मशीन लर्निंग | सॉफ्टवेयर विकास",
    heroDesc: "मुझे तकनीक को समझना, व्यावहारिक एप्लिकेशन बनाना और वास्तविक समस्याओं को हल करने के लिए इंजीनियरिंग अवधारणाओं का उपयोग करना पसंद है।",
    explore: "मेरे प्रोजेक्ट देखें",
    cv: "CV देखें",
    aboutTitle: "मेरी शैक्षणिक यात्रा.",
    eduTitle: "शैक्षणिक आधार.",
    researchTitle: "जिन विषयों को और समझना चाहता हूँ.",
    skillsTitle: "जिन तकनीकों पर काम किया है.",
    projectsTitle: "अवधारणा से कार्यान्वयन तक.",
    pubsTitle: "अनुसंधान और शैक्षणिक कार्य.",
    expTitle: "अनुभव से सीखना.",
    achTitle: "उपलब्धियाँ और पहचान.",
    contactTitle: "विचारों और अवसरों पर जुड़ें.",
    prev: "पिछली तस्वीर",
    next: "अगली तस्वीर",
    all: "सभी प्रोजेक्ट देखें",
    featured: "मुख्य प्रोजेक्ट दिखाएँ",
    rights: "सर्वाधिकार सुरक्षित."
  },

  mr: {
    about: "माझ्याबद्दल",
    education: "शिक्षण",
    research: "संशोधन",
    skills: "कौशल्ये",
    projects: "प्रकल्प",
    publications: "प्रकाशने",
    experience: "अनुभव",
    achievements: "उपलब्धी",
    contact: "संपर्क",
    getInTouch: "संपर्क साधा",
    open: "शैक्षणिक आणि संशोधन संधींसाठी उपलब्ध",
    heroTitle: "अभियांत्रिकी कल्पनांना उपयुक्त उपायांमध्ये रूपांतरित करणे.",
    heroRole: "कॉम्प्युटर इंजिनिअर | AI आणि मशीन लर्निंग | सॉफ्टवेअर विकास",
    heroDesc: "मला तंत्रज्ञान समजून घेणे, उपयुक्त अॅप्लिकेशन्स विकसित करणे आणि वास्तविक समस्या सोडवण्यासाठी अभियांत्रिकी संकल्पना वापरणे आवडते.",
    explore: "माझे प्रकल्प पाहा",
    cv: "CV पाहा",
    aboutTitle: "माझा शैक्षणिक प्रवास.",
    eduTitle: "शैक्षणिक पाया.",
    researchTitle: "अधिक अभ्यास करण्यासारखे विषय.",
    skillsTitle: "वापरलेल्या तंत्रज्ञानाची ओळख.",
    projectsTitle: "कल्पनेपासून अंमलबजावणीपर्यंत.",
    pubsTitle: "संशोधन आणि शैक्षणिक कार्य.",
    expTitle: "अनुभवातून शिकणे.",
    achTitle: "उपलब्धी आणि सन्मान.",
    contactTitle: "कल्पना आणि संधींबद्दल संवाद साधूया.",
    prev: "मागील छायाचित्र",
    next: "पुढील छायाचित्र",
    all: "सर्व प्रकल्प पाहा",
    featured: "निवडक प्रकल्प पाहा",
    rights: "सर्व हक्क राखीव."
  }
};

const achievementSlides = [ 
  {
    image: "/images/achievements/image4.jpeg",
    title: "Best Reader – First Rank Library Award",
    description: "I was awarded first position in the Best Reader Library Award  for being one of the most active readers in the university library."
  },
  {
    image: "/images/achievements/image5.jpeg",
    title: "Academic Excellence Award",
    
  },
  {
    image: "/images/achievements/image6.jpeg",
    title: "University Representative",
    description: "Represented my university in various activities, gaining experience in responsibility, working with others and helped with a few university-level activities."
  },
  {
    image: "/images/achievements/image7.jpeg",
    title: "Academic Topper ",
    
  },
   {
    image: "/images/achievements/4_photo_collage.jpg",
    title: "Infosys Springboard – Learning & Certification Achievement",
    description: "Completed several certifications through Infosys Springboard and shared my feedback on the platform. It was a useful part of my learning journey."
  }
  ,{
    image: "/images/achievements/image9.jpeg",
    title: "Awards",
    
  }
];

function Heading({ eyebrow, title, text, light = false }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Pin() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [all, setAll] = useState(false);
  const [active, setActive] = useState("home");

  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "light"
  );

  const [language, setLanguage] = useState(
    () => localStorage.getItem("portfolio-language") || "en"
  );

  const [slide, setSlide] = useState(0);
  useEffect(() => {
  const interval = setInterval(() => {
    setSlide(currentSlide =>
      (currentSlide + 1) % achievementSlides.length
    );
  }, 3000);

  return () => clearInterval(interval);
}, []);
  const t = translations[language] || translations.en;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  useEffect(() => {
    const els = document.querySelectorAll("main section[id]");

    const obs = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }),
      { rootMargin: "-35% 0px -55% 0px" }
    );

    els.forEach(element => obs.observe(element));

    return () => obs.disconnect();
  }, []);

  const shown = all ? projects : projects.slice(0, 4);

  return (
    <div className="site-shell" data-theme={theme}>
     <div className="topline">
  <span style={{ fontSize: "1rem" }}>PORTFOLIO</span>
</div>

      <header className="header">
        <a className="brand" href="#home" aria-label="Raviraj, home">
  <span className="brand-name">Raviraj<span className="brand-dot"></span></span>
</a>

        <div className="header-controls">
          <select
            aria-label="Select language"
            value={language}
            onChange={event => setLanguage(event.target.value)}
          >
            <option value="en">English</option>
            <option value="de">Deutsch</option>
            <option value="it">Italiano</option>
            <option value="fr">Français</option>
            <option value="hi">हिन्दी</option>
            <option value="mr">मराठी</option>
          </select>

          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label="Toggle colour theme"
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </button>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          {menu ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menu ? "nav open" : "nav"}>
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              onClick={() => setMenu(false)}
            >
              {t[id] || label}
            </a>
          ))}

          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setMenu(false)}
          >
            {t.getInTouch} <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="availability-dot" />
              {t.open}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              {t.heroTitle}
            </motion.h1>

            <p className="hero-lead">{t.heroRole}</p>
            <p className="hero-description">{t.heroDesc}</p>

            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                {t.explore} <ArrowRight size={16} />
              </a>

              <a
                className="button button-outline"
                href="/documents/Raviraj-Bhakare-CV.pdf"
                target="_blank"
                rel="noreferrer"
              >
                {t.cv} <FileText size={16} />
              </a>
            </div>

            <div className="hero-meta">
              <span><Pin /> Nashik, Maharashtra, India</span>
              <span className="meta-separator" />
              <span>B.E. Computer Engineering · 2026</span>
            </div>
          </div>

          <motion.div
            className="hero-photo-wrap"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <img
              src="/images/photo2.jpeg"
              alt="Profile photograph"
              onError={event => {
                event.currentTarget.style.display = "none";
                event.currentTarget.nextElementSibling.style.display = "grid";
              }}
            />

            <div className="photo-placeholder">
              <strong>ADD YOUR PROFILE PHOTO</strong>
              <small>public/images/profile.jpg</small>
            </div>

            <div className="photo-caption">
  <h3 className="caption-name">Raviraj Ramesh Bhakare</h3>
</div>
          </motion.div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-inner">
            <span className="intro-label">A NOTE ON MY APPROACH</span>
            <p>
            I see engineering as a continuous process of learning, exploring and building. I enjoy going beyond theoretical understanding, gaining practical experience and working on problems that challenge me to think differently. Through advanced study and research, I hope to deepen my technical knowledge and develop solutions that can make a meaningful contribution to society.
            </p>
          </div>
        </section>

  
<section className="section section-wrap" id="about">
  <Heading
    eyebrow="01 / ABOUT ME"
    title={t.aboutTitle}
  />

  <div className="about-grid">
    <div className="about-main">
      <p className="large-copy">
        I am a Computer Engineering graduate from Savitribai Phule Pune
        University. During my undergraduate studies, I explored artificial
        intelligence, machine learning, deep learning and computer vision
        through academic projects and research. Working on these projects
        gave me an opportunity to apply what I learned and understand how
        these technologies can be used to address practical problems.
      </p>

      <p>
        My final-year project on deepfake detection further developed my
        interest in AI and digital security. Going forward, I want to explore
        areas such as AI security, embedded and edge systems, and
        high-performance computing in greater depth. I am particularly
        interested in understanding how these fields can complement one
        another and how AI can be integrated with efficient computing
        systems to develop practical solutions.
      </p>

      <p>
        I look forward to deepening my technical knowledge through
        postgraduate study, gaining hands-on engineering experience and
        contributing to research with practical applications.
      </p>
    </div>

    <aside className="about-aside">
      <div className="stat-card">
        <span className="stat-number">
          9.52<span>/10</span>
        </span>
        <span className="stat-label">FINAL CGPA</span>
        
      </div>

      <div className="stat-card">
        <span className="stat-number">
          10.00<span>/10</span>
        </span>
        <span className="stat-label">EIGHTH SEMESTER SGPA</span>
       
      </div>

      <div className="aside-note">
        <span className="note-line" />
        <p>
          My aim is to keep learning, strengthen my fundamentals and
          contribute to work with meaningful engineering value.
        </p>
      </div>
    </aside>
  </div>
</section>


        <section className="section section-muted" id="education">
          <div className="section-wrap">
            <Heading
              eyebrow="02 / EDUCATION"
              title={t.eduTitle}
              text="Formal education and the academic work that shaped my engineering fundamentals."
            />

            <div className="education-card">
              <div className="edu-icon"><GraduationCap size={26} /></div>

              <div className="edu-content">
                <div className="edu-top">
                  <span className="eyebrow">UNDERGRADUATE DEGREE</span>
                  <span className="edu-date">GRADUATED 2026</span>
                </div>

                <h3>Bachelor of Engineering in Computer Engineering</h3>
                <p className="institution">
                  PVG’s College of Engineering & S. S. Dhamankar Institute of
                  Management, Nashik
                </p>
                <p className="university">
                  Savitribai Phule Pune University (SPPU), Maharashtra, India
                </p>

                
              </div>

              <div className="stat-card">
        <span className="stat-number">
          9.52<span>/10</span>
        </span>
        <span className="stat-label">CGPA</span>
        
      </div>
            </div>
          </div>
        </section>

        <section className="section section-dark" id="research">
          <div className="section-wrap">
            <Heading
              eyebrow="03 / RESEARCH INTERESTS"
              title={t.researchTitle}
              text="Areas I am interested in developing further through advanced study, research and hands-on engineering."
              light
            />

            <div className="interest-grid">
              <div className="interest-card">
                <span>01</span>
                <ShieldCheck />
                <h3>AI & Digital Security</h3>
                <p>
                  Trustworthy AI, deepfake detection, AI security and the
                  broader intersection of machine learning and cybersecurity.
                </p>
              </div>

              <div className="interest-card">
                <span>02</span>
                <Cpu />
                <h3>Embedded & Edge Systems</h3>
                <p>
                  Efficient intelligent systems, edge computing and the
                  relationship between software and hardware.
                </p>
              </div>

              <div className="interest-card">
                <span>03</span>
                <Network />
                <h3>High-Performance Computing</h3>
                <p>
                  Computational systems, scalable workloads and efficient
                  processing for demanding applications.
                </p>
              </div>

              <div className="interest-card">
                <span>04</span>
                <Microscope />
                <h3>Applied Machine Learning</h3>
                <p>
                  Computer vision and learning-based approaches to practical
                  engineering and research problems.
                </p>
              </div>
            </div>

            
          </div>
        </section>

        <section className="section section-wrap" id="skills">
          <Heading
            eyebrow="04 / TECHNICAL SKILLS"
            title={t.skillsTitle}
            text="A snapshot of technologies and concepts used across coursework, internships and projects."
          />

          <div className="skills-grid">
            {skillGroups.map(group => {
              const Icon = group.icon;

              return (
                <div className="skill-card" key={group.title}>
                  <div className="skill-heading">
                    <span className="skill-icon"><Icon size={19} /></span>
                    <h3>{group.title}</h3>
                  </div>

                  <div className="skill-pills">
                    {group.items.map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          
        </section>

        <section className="section section-muted" id="projects">
          <div className="section-wrap">
            <Heading
              eyebrow="05 / SELECTED PROJECTS"
              title={t.projectsTitle}
              text="A selection of academic and independent work. Each repository provides further context on the implementation."
            />

            <div className="projects-grid">
              {shown.map(project => (
                <article className="project-card" key={project.n}>
                  <div className={`project-visual visual-${project.n}`}>
                    <div className="visual-top">
                      <span>PROJECT / {project.n}</span>
                      
                    </div>

                    <div className="visual-mark">{project.mark}</div>

                    <div className="visual-bottom">
                      <span>{project.type}</span>
                      <span className="visual-arrow">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>

                  <div className="project-body">
                    <span className="project-category">{project.type}</span>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>

                    <div className="project-tags">
                      {project.tags.map(tag => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <a
                      className="text-link"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View repository <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="projects-more">
              <button
                className="button button-outline"
                onClick={() => setAll(!all)}
              >
                {all ? t.featured : t.all}
                <ChevronDown className={all ? "rotate" : ""} size={16} />
              </button>
            </div>

           
          </div>
        </section>

        <section className="section section-wrap" id="publications">
          <Heading
            eyebrow="06 / RESEARCH & PUBLICATIONS"
            title={t.pubsTitle}
            text="Research activity focused on deepfake image detection and memory-informed learning approaches."
          />

          <div className="publication-list">
            <article className="publication-card">
              <div className="pub-index">PAPER<br />01</div>

              <div className="pub-content">
                <span className="pub-type">RESEARCH PUBLICATION</span>
                <h3>
                  Ambiguity-Aware Deepfake Image Detection Using StyleGAN2-ADA and CNN with Memory-Guided Recall
                </h3>
                <p> Published in the First International Conference on Data
          Intelligence and Smart Communication (IC-DAIS 2026),
          River Publishers.</p>

                <div className="pub-meta">
                  <span>Chapter 136</span>
                    
                </div>

                <a
                  className="text-link"
                  href="https://doi.org/10.13052/rp-9788743817109A136"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit publisher website <ArrowUpRight size={15} />
                </a>
               <a
  className="text-link"
  href="/documents/Publication_ICRATM_Certificate.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  View Conference Certificate <ArrowUpRight size={15} />
</a>
<a
  className="text-link"
  href="/documents/4750__CRC.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  View Research Paper <ArrowUpRight size={15} />
</a>
              </div>

              <div className="pub-symbol"><BookOpen size={24} /></div>
            </article>

            <article className="publication-card">
              <div className="pub-index">PAPER<br />02</div>

              <div className="pub-content">
                <span className="pub-type">JOURNAL PAPER PUBLISHED </span>
                <h3>
                   StyleGAN2-ADA Signature Extraction with Recall Enhanced CNNs
                   for Static Deepfake Image Detection 
                </h3>
                <p>
                  Published in IJIRT, Volume 12, Issue 6, November 2025 | ISSN: 2349-6002
                </p>

                <div className="pub-meta">
                  <span>IJIRT Paper ID: IJIRT187179</span>
                 
                </div>
                <a
          className="text-link"
          href="https://ijirt.org/publishedpaper/IJIRT187179_PAPER.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Visit publisher website <ArrowUpRight size={15} />
        </a> 
         <a
  className="text-link"
  href="/documents/IJIRT_Certificate1.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  View Conference Certificate <ArrowUpRight size={15} />
</a>
              </div>

              <div className="pub-symbol"><Microscope size={24} /></div>
            </article>
          </div>

          <div className="patent-strip">
            <div className="patent-icon"><ShieldCheck size={22} /></div>

            <div>
              <span className="pub-type">INTELLECTUAL PROPERTY</span>
              <h3>Patent application filed</h3>
              <p>
                ADAPTIVE DEEPFAKE IMAGE DETECTION USING STYLEGAN2-
                ADA AND GENERATIVE MEMORY REPLAY
              </p>
              <small>
              Application Reference Number: AIPCRef.No.IP2452
              </small>
              <br />
              <small>
              Filed application; patent grant is not yet claimed.
              </small>
            </div>

            <span className="filed-label">APPLICATION FILED</span>
          </div>
        </section>

        <section className="section section-muted" id="experience">
          <div className="section-wrap">
            <Heading
              eyebrow="07 / PROFESSIONAL EXPERIENCE"
              title={t.expTitle}
              text="Internship and project-based exposure across applied AI, Python development and engineering environments."
            />

            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-marker">
                  <BriefcaseBusiness size={17} />
                </div>

                
<div className="timeline-content">
  <div className="timeline-top">
    <span className="pub-type">SPECIALIZED PROJECT WORK</span>
    <span className="timeline-date">NOV 2026 — PRESENT</span>
  </div>

  <h3>Specialized Project Work Trainee</h3>
  <h4>Aerospace Organization</h4>

  <p>
    Working as a Specialized Project Work Trainee in the aerospace
    sector, gaining practical exposure to a professional engineering
    environment while learning about engineering systems and hardware
    configurations.
  </p>

  <p>
    Adapting AI models to available computing resources for local
    deployment as part of assigned project-related activities.
  </p>

  <div className="experience-skills">
    <span>Professional Discipline</span>
    <span>Teamwork</span>
    <span>Time Management</span>
    <span>Technical Documentation</span>
    <span>Problem-Solving</span>
    <span>Attention to Detail</span>
    <span>Quality Awareness</span>
    <span>Adaptability</span>
  </div>

  <br />

  <p className="confidential-note">
    <ShieldCheck size={14} />
    Project-specific information is intentionally not disclosed.
  </p>
</div>

              </article>

              <article className="timeline-item">
                <div className="timeline-marker">
                  <BriefcaseBusiness size={17} />
                </div>

                <div className="timeline-content">
                  <div className="timeline-top">
                    <span className="pub-type">AI / ML INTERNSHIP</span>
                    <span className="timeline-date">FEB — MAR 2025</span>
                  </div>

                  <h3>AI/ML Intern</h3>
                  <h4>Edunet Foundation · TechSaksham initiative</h4>
                  <p>
                   Worked on a pose-estimation application using Python, OpenCV and MediaPipe. Focused on detecting body keypoints from live webcam input and improving the speed and stability of the application.
                  </p>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-marker">
                  <BriefcaseBusiness size={17} />
                </div>

                <div className="timeline-content">
                  <div className="timeline-top">
                    <span className="pub-type">PYTHON DEVELOPMENT & TEACHING</span>
                    <span className="timeline-date">DEC 2024 — JAN 2025</span>
                  </div>

                  <h3>Python Developer & Teaching Intern</h3>
                  <h4>Talent Battle</h4>
                  <p>
                   Developed a Railway Reservation System using Python and SQLite. Also worked with database queries and application workflows, while supporting teaching and learning activities.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="achievements">
          <Heading
            eyebrow="08 / ACHIEVEMENTS & CERTIFICATIONS"
            title={t.achTitle}
            text="Awards, academic honors, and highlights from my time at university."
          />

          <div className="achievement-layout">
            <div className="achievement-gallery">
              <div className="gallery-frame">
                <img
                  key={achievementSlides[slide].image}
                  src={achievementSlides[slide].image}
                  alt={achievementSlides[slide].title}
                  onError={event => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextElementSibling.style.display = "grid";
                  }}
                />

                <div className="gallery-placeholder">
                  <Award size={34} />
                  <strong>ADD ACHIEVEMENT PHOTO</strong>
                  <small>{achievementSlides[slide].image}</small>
                </div>

                <button
                  className="gallery-arrow previous"
                  onClick={() =>
                    setSlide((slide - 1 + achievementSlides.length) % achievementSlides.length)
                  }
                  aria-label={t.prev}
                >
                  <ChevronLeft />
                </button>

                <button
                  className="gallery-arrow next"
                  onClick={() =>
                    setSlide((slide + 1) % achievementSlides.length)
                  }
                  aria-label={t.next}
                >
                  <ChevronRight />
                </button>

                <span className="gallery-counter">
                  {slide + 1} / {achievementSlides.length}
                </span>
              </div>

              <div className="gallery-caption">
                <h3>{achievementSlides[slide].title}</h3>
                <p>{achievementSlides[slide].description}</p>
              </div>

              <div className="gallery-dots">
                {achievementSlides.map((item, index) => (
                  <button
                    key={item.image}
                    className={index === slide ? "active" : ""}
                    onClick={() => setSlide(index)}
                    aria-label={`Show achievement ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="achievement-side">
              <div className="leadership-card">
                <div className="achievement-icon"><Award size={22} /></div>
                <span className="pub-type">LEADERSHIP & REPRESENTATION</span>
                <h3>University Representative</h3>
                <p>
                  Served as a university representative, reflecting involvement
                  in academic activities and a commitment to responsibility and
                  collaboration.
                </p>
              </div>

              <div className="cert-card">
                <div className="cert-heading">
                  <span className="achievement-icon">
                    <GraduationCap size={21} />
                  </span>

                  <div>
                    <span className="pub-type">SELECTED CREDENTIALS</span>
                    <h3>Certifications & learning</h3>
                  </div>
                </div>

                <ul>
                  {certs.map(cert => (
                    <li key={cert}>
                      <Check size={15} />
                      {cert}
                    </li>
                  ))}
                </ul>

               
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <span className="eyebrow">09 / CONTACT</span>
              <h2>{t.contactTitle}</h2>
              <p>
                For academic discussions, research collaboration or professional
                opportunities, feel free to get in touch.
              </p>
            </div>

            <div className="contact-actions">
              <a className="contact-link primary" href={`mailto:${email}`}>
                <Mail size={18} />
                <span><small>EMAIL</small>{email}</span>
                <ArrowUpRight size={17} />
              </a>

              <a
                className="contact-link"
                href={linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} />
                <span><small>LINKEDIN</small>Connect professionally</span>
                <ArrowUpRight size={17} />
              </a>

              <a
                className="contact-link"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                <span><small>GITHUB</small>Explore my repositories</span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <a className="footer-brand" href="#home">Portfolio</a>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()}. {t.rights}</span>
        </div>
      </footer>
    </div>
  );
}