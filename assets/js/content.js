/**
 * ============================================================================
 *  SITE CONTENT  —  Edit everything about your portfolio here.
 * ============================================================================
 *
 *  This is the ONLY file you normally need to touch. No HTML/CSS required.
 *
 *  Image swaps: drop your real file into assets/images/ (keep the same name
 *  to skip editing), or update the path below. See assets/images/README.md.
 * ============================================================================
 */

window.SITE_CONTENT = {
  // ---- Browser tab + SEO --------------------------------------------------
  meta: {
    title: "Asawari Sakharkar — Information Designer & UX Researcher",
    description:
      "Portfolio of Asawari Sakharkar — Information Designer, UX Designer and Product Designer.",
    favicon: "assets/favicononinini.jpeg",
  },

  // ---- Header -------------------------------------------------------------
  header: {
    resumeLabel: "Resume",
    resumeFile: "assets/resume/Asawari's Resume for protfolio.pdf",
    findMeText: "You can find me on",
    // `icon` must match a key in assets/js/icons.js. Leave url "" to hide.
    socials: [
      { icon: "medium", label: "Medium", url: "https://medium.com/@asawarisakharkar2000" },
      { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/asawari-sakharkar-0861b3300/" },
      { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/lily_in_august?igsh=ODhkdXgzdnd6YWtw" },
    ],
  },

  // ---- Hero ---------------------------------------------------------------
  hero: {
    name: "Asawari Sakharkar",
    tagline:
      "Information designer with a background in UX research, data visualization, and front-end development, working across research, design, and product development.",
    subtitle: "I turn ambiguous problems into evidence, and evidence into design decisions.",
    image: "assets/images/Group 32.png",
    imageAlt: "Two portraits of Asawari inside an open locket",
  },

  // ---- Skills ----------------------------------------------------------
  expertise: {
    heading: "Skills",
    groups: [
      {
        number: "01",
        title: "Research & Discovery",
        description: "Understanding people, behaviour and the context behind problems.",
      },
      {
        number: "02",
        title: "Experience Design",
        description: "Translating insights into intuitive and meaningful experiences.",
      },
      {
        number: "03",
        title: "Data & Storytelling",
        description: "Finding patterns in data and making information easier to understand.",
      },
      {
        number: "04",
        title: "Technology & Prototyping",
        description: "Experimenting with emerging tools to bring ideas to life.",
      },
    ],
    // accent:true renders the outlined pill style ("And an outfit planner").
    tags: [
      { label: "User Research", group: "Research & Discovery" },
      { label: "Accessibility", group: "Research & Discovery" },
      { label: "User Interviews", group: "Research & Discovery" },
      { label: "Contextual Inquiry", group: "Research & Discovery" },
      { label: "Desk Research", group: "Research & Discovery" },
      { label: "Affinity & Journey Mapping", group: "Research & Discovery" },
      { label: "Behavioural Research", group: "Research & Discovery" },
      { label: "Insight Synthesis", group: "Research & Discovery" },
      { label: "Problem Framing", group: "Research & Discovery" },
      { label: "UX Design", group: "Experience Design" },
      { label: "UI Design", group: "Experience Design" },
      { label: "Design Strategy", group: "Experience Design" },
      { label: "UX Writing", group: "Experience Design" },
      { label: "Data Analysis", group: "Data & Storytelling" },
      { label: "Research & Data Visualization", group: "Data & Storytelling" },
      { label: "Data Narratives", group: "Data & Storytelling" },
      { label: "AI Agents", group: "Technology & Prototyping" },
      { label: "AI-assisted Prototyping", group: "Technology & Prototyping" },
      { label: "AI Workflow Design", group: "Technology & Prototyping" },
      { label: "AI Evaluation & Responsible Design", group: "Technology & Prototyping" },
      { label: "Prototyping", group: "Technology & Prototyping" },
      { label: "Content & Discoverability", group: "Data & Storytelling" },
      { label: "Generative Engine Optimization (GEO)", group: "Technology & Prototyping" },
    //  { label: "And an Outfit Planner", accent: true },
    ],
  },

  // ---- My Projects --------------------------------------------------------
  projects: {
    heading: "Projects you need to see",
    // Add an ISO date (YYYY-MM-DD) to a project when its actual project date
    // is known. Undated projects remain in the final, explicitly labelled
    // milestone instead of being assigned a date.
    timeline: {
      filters: ["All", "UX", "Research", "Research & Data Visualization", "Physical Product", "Ecosystem Mapping", "Development"],
    },
    // Each category has a subtitle and a live case-study count.
    categories: [
      {
        title: "UX Case Studies",
        items: [
          {
            image: "assets/images/optimized/projects/needs-not-labels-tile.webp",
            title: "Seed",
            latest: true,
            description: "An external brain for adults with ADHD, helping with the mundane tasks that drain them.",
            tags: ["ADHD", "Executive Function", "UX Design", "Inclusive Design"],
            role: "UX Designer",
            url: "https://www.behance.net/gallery/259589821/Seed-An-external-brain-for-adults-with-ADHD",
          },
          {
            image: "assets/images/optimized/projects/hr-system-tile.webp",
            title: "Untangling the hiring workflow in an HR system",
            date: "2026-12-06",
            status: "Completed",
            cardLabel: "System Analysis",
            description: "System analysis of a hiring and applicant-tracking workflow, from process mapping to a redesigned HR experience.",
            tags: ["System Analysis", "Information Architecture", "UX Design", "Workflow Mapping"],
            role: "UX Designer, System Analyst and Researcher",
            problem: "Fragmented HR processes and excessive back-and-forth in the hiring workflow",
            research: "Mapped twelve HR modules, stakeholder roles, data flows, authority, and hiring workflows",
            solution: "A clearer applicant-tracking experience based on the hiring process and its jobs to be done",
            impact: "Reduced ambiguity across applicant screening, manager feedback, and HR handoffs",
            page: "case-studies/hr-system-case-study.html",
          },
          { image: "assets/images/optimized/projects/Arohi_tileImage.webp",
            title: "Arohi: Disaster Management Interface", 
            date: "2025-08-05",
            description: "A case study exploring a clearer interface for disaster management.", 
            tags: ["Disaster Response", "Information Architecture", "Scenario Mapping", "Ecosystem Design"], 
            role: "UX Designer, Information Architect",
            problem: "Communication and coordination issues in disaster management",
            research: "Data points prioritized and mapped to user needs",
            solution: "Information architecture and interface design",
            impact: "Emotional support and improved coordination",
            pdf: "assets/project-pdfs/Arohi.pdf", url: "https://www.behance.net/gallery/245227537/AROHI-Disaster-Management-Interface" 
          },

          { image: "assets/images/optimized/projects/suchalck_tileImage.webp",
            title: "Suchalak: Better Navigation", 
            date: "2025-09-04",
            description: "A navigation-focused case study exploring intuitive wayfinding.", 
            tags: ["Navigation", "Data Driven Design","UI Design", "Psychology"],
            role: "UX Researcher, Information Designer",
            problem: "Making navigation situationally aware",
            research: "Finding the right data points to improve navigation",
            solution: "Intuitive UI cues and information",
            impact: "Situationally aware navigation and improved user experience",
            pdf: "assets/project-pdfs/Suchalak.pdf", url: "https://www.behance.net/gallery/245164655/Suchalak" 
          },

          { image: "assets/images/optimized/projects/mae_tileImage.webp",
            title: "Mae: Virtual Mom", 
            date: "2026-08-19",
            description: "A virtual companion concept centered on everyday wellbeing support.", 
            tags: ["Digital Wellbeing", "UX Design","App UI", "User Research", "Data Analysis"], 
            role: "UX Designer, Researcher",
            problem: "Mood based food habits and wellbeing support for users",
            research: "Understanding user needs and preferences through interviews and surveys",
            solution: "A virtual companion app that provides personalized wellbeing support and guidance",
            impact: "Adjust cravings and improve overall wellbeing through personalized support and guidance",
            pdf: "assets/project-pdfs/Mae.pdf", url: "https://www.behance.net/gallery/254510655/Mae-Virtual-mom-who-takes-care-of-your-welbeing" 
          },

          { image: "assets/images/optimized/projects/dandelion_tileImage.webp",
            title: "Dandelion: To Break Your Overthinking", 
            date: "2026-09-13",
            status: "Completed",
            description: "A digital concept for helping people recognize and work through overthinking.", 
            tags: ["Quality of life", "Prototyping","Usability","Vibe coding"], 
            role: "UX Designer, Researcher, Prototyper",
            problem: "Helping users recognize and work through overthinking patterns",
            research: "Effective methods for identifying and addressing overthinking behaviors",
            solution: "Accessible and engaging digital tools for self-reflection and overthinking",
            impact: "Improved mental clarity and reduced overthinking through self-reflection and mindfulness practices",
            pdf: "assets/project-pdfs/Dandelion.pdf", url: "https://www.behance.net/gallery/255660865/Dandelion-to-break-your-overthinking" 
          },
        ],
      },
      {
        title: "UI Case Studies",
        items: [
          { image: "assets/images/optimized/projects/sruti_tileImage.webp",
            title: "Śruti: Corporate Learning Platform", 
            date: "2025-11-27",
            description: "A learning platform concept focused on access to corporate training.", 
            tags: ["Corporate Learning", "UI/UX Design","Design Thinking"], 
            role: "UX Designer, UI Designer, Researcher",
            problem: "Multiple tabs and scattered information leading to confusion and inefficiency in corporate learning",
            research: "Best practices for corporate learning platforms and user needs analysis",
            solution: "Cumulative learning platform with a unified interface and streamlined navigation",
            impact: "Improved learning outcomes and user satisfaction through a more intuitive and efficient learning experience",
            pdf: "assets/project-pdfs/Sruti.pdf", 
            url: "https://www.behance.net/gallery/246535769/Corporate-Learning-Platform" 
          },

          { image: "assets/images/optimized/projects/UniversalCalculator_tileImage.webp",
            title: "Universal Calculator", 
            date: "2024-04-29",
            description: "A flexible calculator interface for everyday calculations.", 
            tags: ["Utility", "UI Design"], 
            role: "UI Designer",
            problem: "Plain and unengaging calculator interfaces that lack flexibility and customization",
            research: "User needs and preferences for calculator interfaces, including common use cases and desired features",
            solution: "Tactile and visually engaging calculator interface",
            impact: "Improved user experience and engagement through a more flexible and customizable calculator interface",
            pdf: "assets/project-pdfs/UniversalCalculator.pdf", 
            url: "https://www.behance.net/gallery/224749961/Daily-UI-004" },
        ],
      },
      {
        title: "Research & Data Visualization",
        items: [
          { image: "assets/images/optimized/projects/perfume_tileImage.webp",
            title: "What fragrances do college students prefer?", 
            date: "2026-07-19",
            description: "A data-led look at fragrance preferences among college students.", 
            tags: ["Student Preferences", "Research & Data Visualization"], 
            role: "Information Designer",
            problem: "Preferences and trends in fragrance",
            research: "Pattern finding and data analysis of fragrance preferences among college students",
            solution: "Data visualization and insights into fragrance preferences",
            impact: "Most preferred fragrances and trends among college students, informing marketing and product development decisions",
            pdf: "assets/project-pdfs/Perfume.pdf", 
            url: "https://www.behance.net/gallery/252967607/What-fragrances-do-college-students-prefer" 
          },
          { image: "assets/images/optimized/projects/sagaram_tileImage.webp",
            title: "Sagarm: Effect of Ocean Acidification", 
            date: "2025-10-12",
            description: "A data visualization exploring the effects of ocean acidification.", 
            tags: ["Research & Data Visualization", "Ocean Acidification"], 
            role: "Information Designer",
            problem: "Understanding the impact of ocean acidification on marine ecosystems and human communities",
            research: "Finding relevant data and analyzing the effects of ocean acidification on marine life and human communities",
            solution: "Data visualization and insights into the effects of ocean acidification",
            impact: "Enhanced understanding of the impacts of ocean acidification on marine and human communities",
            pdf: "assets/project-pdfs/Sagarm.pdf", 
            url: "https://www.behance.net/gallery/246071569/Effect-of-Ocean-Acidification" },
          {
            title: "The House of Belonging: ADHD Ecosystem Map",
            image: "assets/images/optimized/projects/house-of-belonging-tile.webp",
            date: "2026-11-04",
            status: "In Progress",
            cardLabel: "Ecosystem Mapping",
            description: "An interactive ecosystem map showing closeness as rooms in a house.",
            tags: ["ADHD", "Ecosystem Mapping", "Information Design"],
            categories: ["Ecosystem Mapping", "Research & Data Visualization"],
            role: "Information Designer",
            problem: "Making emotional closeness and masking visible in an ADHD ecosystem",
            research: "Mapping relationships by closeness, context, and emotional safety",
            solution: "An interactive top-view house map with explorable relationship layers",
            impact: "A clearer way to understand belonging, distance, and masking",
            page: "case-studies/The House of Belonging — ADHD ecosystem map (top view).html",
          },
          {
            title: "ADHD, after childhood: A data-led look at adult ADHD",
            image: "assets/images/optimized/projects/ADHDReseach.webp",
            date: "2026-11-04",
            status: "In Progress",
            cardLabel: "Adult ADHD Research",
            description: "A data-led research story on how ADHD continues to affect people beyond childhood.",
            tags: ["ADHD", "Adult ADHD", "Research", "Data Visualization"],
            categories: ["Research & Data Visualization"],
            role: "Information Designer",
            problem: "Explaining how ADHD symptoms and their effects continue into adult life",
            research: "Synthesizing research on adult ADHD, changing symptoms, and coping strategies",
            // solution: "A scroll-through data story about ADHD beyond childhood",
            // impact: "Making adult ADHD research easier to understand through a clear visual narrative",
            page: "case-studies/ADHD, after childhood ver2.html",
          },
        ],
      },
      {
        title: "Physical Product",
        items: [
          {
            title: "Sense Shift: An Empathy Kit",
            image: "assets/images/optimized/projects/sense-shift-tile.webp",
            gridBefore: "Universal Calculator",
            description: "A physical empathy kit designed to help people experience and understand different perspectives.",
            tags: ["Empathy", "Physical Product", "Inclusive Design"],
            role: "Product Designer",
            problem: "Helping people build empathy through an accessible, tactile experience",
            url: "https://www.behance.net/gallery/247965495/Sense-Shift-An-Empathy-Kit",
          },
        ],
      },
    ],
    // The final outlined "See more" card in the design.
    seeMore: { label: "See more on Behance", url: "https://www.behance.net/asawarisakhark" },
  },

  // ---- Medium Articles ---------------------------------------------------
  articles: {
    heading: "Latest from Medium",
    subheading: "Keep up with reading from my Medium",
    items: [
      {
        title: "Our Different Senses",
        excerpt: "When we understand an object through a different lens.",
        date: "Aug 9, 2026",
        // TODO: replace the profile URL with this article's direct URL.
        url: "https://medium.com/@asawarisakharkar2000",
        image: "assets/images/optimized/medium_imges/e257b2a72d0a35f8c6dfb072447f3f22.webp",
      },
      {
        title: "The diffrences in design POV and strategy POV",
        excerpt: "When your design gets rejected because it has no selling point.",
        date: "July 12, 2026",
        // TODO: replace the profile URL with this article's direct URL.
        url: "https://medium.com/@asawarisakharkar2000",
        image: "assets/images/optimized/medium_imges/0_aGJIN3s4E_CcSgUX.webp",
      },
      {
        title: "10 Practices that helped me in my UX Summer Internship this year",
        excerpt: "The practices I picked up while working as a UX Design Intern at Cosmino (a startup) that helped me design and deliver better.",
        date: "June 27, 2026",
        // TODO: replace the profile URL with this article's direct URL.
        url: "https://medium.com/@asawarisakharkar2000",
        image: "assets/images/optimized/medium_imges/c893f0c327a7ac9697d56e08f8285203.webp",
      },
    ],
  },

  // ---- My Experience (timeline) ------------------------------------------
  experience: {
    heading: "Professional Experience",
    // `current: true` gives the filled timeline dot (recent roles).
    items: [
      {
        role: "UX Designer/Researcher Intern",
        org: "Cosmino",
        duration: "April 2026 - June 2026",
        location: "Pune",
        // current: true,
        description: [
          "Conducted 15+ semi-structured user interviews to investigate product strong points and expectation for the product background.",
          "Synthesized interview findings into 4 primary user segments and end-to-end journey maps, surfacing patterns across complex workflows for cross-functional stakeholders",
          "Translated research insight into 20+ redesigned website pages, improving information hierarchy and content discoverability based on evidence rather than assumption.",
          "Designed 30+ mobile app screens by translating research findings directly into interaction flows and feature recommendations that shaped product roadmap decisions.",
          "Built the Business Model Canvas and partnered with 3 cross-functional teams to connect research findings to business and marketing strategy",
        ],
      },
      {
        role: "UX Design Consultant",
        org: "Saarogya",
        duration: "Feb 2026 - July 2026",
        location: "Pune",
        // current: true,
        description: [
          "Support design and product decisions by aligning them with the organization's vision.",
          "Contribute to the UX and Human-Centered Design (HCD) of Nitya Karma and 16 Points.",
          "Lead the redesign of the company website to improve user experience and engagement.",
        ],
      },
      {
        role: "UI / UX Designer Intern",
        org: "Diginovators",
        duration: "Mar 2024 - June 2024",
        location: "Pune",
        description: [
          "Designed responsive web interfaces for 2 client projects, working directly with project managers and senior designers",
          "Presented design concepts and research rationale during review sessions, incorporating stakeholder feedback across 4+ iterations",
          "Created 15+ wireframes and high-fidelity prototypes throughout a structured design-thinking process",
        ],
      },
      {
        role: "UI Developer",
        org: "Red Nucleus",
        duration: "May 2022 - April 2024",
        location: "Pune",
        description: [
          "Built and maintained 25+ e-learning modules for global pharmaceutical clients, working within strict compliance, accessibility, and multi-market localization constraints",
          "Performed systematic QA across desktop, mobile, and tablet devices, identifying and resolving 100+ usability and responsiveness issues",
          "Collaborated daily with designers, developers, and QA specialists, translating design intent into production-ready outcomes",
        ],
      },
    ],
  },

  // ---- My Education (timeline) -------------------------------------------
  education: {
    heading: "Academic Background",
    items: [
      {
        institute: "MIT Institute of Design, Pune",
        degree: "Master's of Design (MDes)",
        program: "Information Design and Data Visualization",
        coursework: ["Information Design", "Research & Data Visualization", "Design Research", "Design Strategy"],
        period: "July 2024 - July 2027",
        location: "Pune, Maharashtra",
        current: true,
      },
      {
        institute: "Edit Institute, Pune",
        degree: "Diploma of Designing",
        program: "UI/UX Designing",
        coursework: ["Fintech Design", "Design Thinking", "User Experience Design","User Interface Design"],
        period: "July 2023 - Dec 2023",
        location: "Pune, Maharashtra",
      },
      {
        institute: "Vishwakarma Institute of Technology, Pune",
        degree: "Bachelor's of Technology (BTech)",
        program: "Electronics Engineering",
        coursework: ["Machine Learning", "Neural Networks", "Internet of Things"],
        period: "Aug 2018 - Aug 2022",
        location: "Pune, Maharashtra",
      },
    ],
  },

  // ---- Books section ------------------------------------------------------
  books: {
    description: [
      "I love to read books as they are something that jogs my imagination, forces me to  step out of my own bubble of prespective and makes me think about things in a different way.",
      "These are the covers I keep coming back to read and loved. I hope you find something here that sparks your curiosity, too.",
    ],
  },

  // ---- Fashion gallery (horizontal scroll) -------------------------------
  fashion: {
    heading: "About Me",
    greeting: "Hi, I'm Asawari.",
    aboutImage: "assets/images/optimized/portrait/Group 19.webp",
    aboutImageAlt: "A collage of Asawari in three outfits",
    paragraphs: [
      "I'm an information designer finishing my master's at MIT Institute of Design in Pune. Before that I spent two years as a UI developer building e-learning modules for pharmaceutical companies, so I've lived on both sides of the design-to-code handoff.",
      "That's kind of my thing now; I design interfaces and I can also build them, which means fewer things get lost in translation.",
      "Lately I've been focused on how you structure complex information so people can actually act on it, especially in high-stakes contexts like emergency response or regulated industries. I'm looking for roles where that combination of design thinking and front-end ability is actually valued, not just nice-to-have.",
    ],
    booksHeading: "Books that I have read and loved",
    subheading: "Outfit that speak my style and personality",
    outfitIntro:
      "A collection of looks that capture my personal style, from everyday favorites to pieces I love experimenting with.",
    books: [
      {
        title: "The Creative Act: A Way of Being",
        image: "assets/images/optimized/book-covers/image.webp",
      },
      {
        title: "The Wedding Dress",
        image: "assets/images/optimized/book-covers/image-1.webp",
      },
      {
        title: "The Palace of Illusions",
        image: "assets/images/optimized/book-covers/image-2.webp",
      },
      {
        title: "Memoirs of a Geisha",
        image: "assets/images/optimized/book-covers/image-3.webp",
      },
      {
        title: "The Alchemist",
        image: "assets/images/optimized/book-covers/image-4.webp",
      },
      {
        title: "Deception Point",
        image: "assets/images/optimized/book-covers/image 60.webp",
      },
      {
        title: "Harry Potter and the Cursed Child",
        image: "assets/images/optimized/book-covers/image-1a.webp",
      },
      {
        title: "Krishna: Life and Song of the Blue God",
        image: "assets/images/optimized/book-covers/image-2c.webp",
      },
      {
        title: "The Last Queen",
        image: "assets/images/optimized/book-covers/image-3g.webp",
      },
      {
        title: "The Kite Runner",
        image: "assets/images/optimized/book-covers/image-4s.webp",
      },
      {
        title: "The Book of Ichigo Ichie",
        image: "assets/images/optimized/book-covers/image-5.webp",
      },
      {
        title: "The Legend of Parshu-Raam",
        image: "assets/images/optimized/book-covers/image-7.webp",
      },
      {
        title: "Vishwamitra",
        image: "assets/images/optimized/book-covers/image-8.webp",
      },
      {
        title: "Dollar Bahu",
        image: "assets/images/optimized/book-covers/image-9.webp",
      },
      {
        title: "Three Thousand Stitches",
        image: "assets/images/optimized/book-covers/image-10.webp",
      },
      {
        title: "Mahashweta",
        image: "assets/images/optimized/book-covers/image-11.webp",
      },
      {
        title: "Valmiki's Women",
        image: "assets/images/optimized/book-covers/image-12.webp",
      },
      {
        title: "Cosmos",
        image: "assets/images/optimized/book-covers/image-14.webp",
      },
      {
        title: "Devi Purana",
        image: "assets/images/optimized/book-covers/image-15.webp",
      },
      {
        title: "Taiwan Travelogue",
        image: "assets/images/optimized/book-covers/image-16.webp",
      },
      {
        title: "Here, There and Everywhere",
        image: "assets/images/optimized/book-covers/image-17.webp",
      },
      {
        title: "The Courage to Be Disliked",
        image: "assets/images/optimized/book-covers/image-18.webp",
      },
      {
        title: "White Elephant",
        image: "assets/images/optimized/book-covers/image-19.webp",
      },
      {
        title: "The Forest of Enchantments",
        image: "assets/images/optimized/book-covers/image-20.webp",
      },
      {
        title: "The Diary of a Young Girl",
        image: "assets/images/optimized/book-covers/image-21.webp",
      },
      {
        title: "Kaizen",
        image: "assets/images/optimized/book-covers/imagea.webp",
      },
      {
        title: "Fooled By Randomness",
        image: "assets/images/optimized/book-covers/image_10.webp",
      },
      {
        title: "Verity",
        image: "assets/images/optimized/book-covers/verity.webp",
      },
      {
        title: "LSC",
        image: "assets/images/optimized/book-covers/LSC.webp",
      },
    ],
    // Portrait images scroll horizontally in an auto-moving carousel.
    // Add/remove freely — file names are URL-encoded automatically in main.js.
    photos: [
      { image: "assets/images/outfits/optimized/PXL_20250513_092102550.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20250702_120640103~2.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20250704_091924545.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20250706_072907889.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/PXL_20250914_093009357.jpg", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20250914_093252510.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20251121_060315568.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/PXL_20251121_100308571.MP.jpg", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20251219_114134998.MP~2.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20260414_041024176.MP.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20260507_063136141.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20260510_032905458.MP.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20260525_105654420.webp", alt: "Outfit check" },
      { image: "assets/images/outfits/optimized/PXL_20260601_080635618.webp", alt: "Outfit check" },
    ],
  },

  // ---- Let's Connect (footer) --------------------------------------------
  connect: {
    heading: "Hiring for UX or Information Design? Let's talk.",
    email: "asawarisakharkar2000@gmail.com",
    // Right-hand quick links with a diagonal arrow, as in the design.
    links: [
      { label: "Medium Articles", url: "https://medium.com/@asawarisakharkar2000" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/asawari-sakharkar-0861b3300/" },
    ],
  },
};
