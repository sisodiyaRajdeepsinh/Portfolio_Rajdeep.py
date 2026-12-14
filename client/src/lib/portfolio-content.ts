// Signal / Field Notes: resume-backed content model for Rajdeepsinh Sisodiya.
// Keep this file as the single editing surface for professional content.

export const portfolio = {
  identity: {
    name: "Rajdeepsinh Sisodiya",
    role: "IIoT Trainee",
    location: "Ahmedabad, Gujarat, India",
    positioning: "Computer Engineering graduate building practical systems across Industrial IoT, Python/ML development, computer vision, and software quality.",
    label: "IIoT / PYTHON / AI-ML",
  },
  links: [
    { label: "GitHub", value: "github.com/sisodiyaRajdeepsinh", href: "https://github.com/sisodiyaRajdeepsinh" },
    { label: "LinkedIn", value: "/in/sisodiyarajdeepsinh", href: "https://www.linkedin.com/in/sisodiyarajdeepsinh" },
    { label: "Email", value: "rajdeepsinhsisodiya.d@gmail.com", href: "mailto:rajdeepsinhsisodiya.d@gmail.com" },
  ],
  resume: "/Rajdeepsinh_Sisodiya_Resume_ATS.pdf",
  projects: [
    {
      index: "01",
      title: "Driver Drowsiness Detection System",
      category: "Computer Vision",
      year: "2026",
      image: "/computer-vision-illustration.jpg",
      summary: "Real-time detection system combining a custom-trained PyTorch CNN with eye-aspect-ratio signals for fatigue-related driving risk.",
      approach: "Combined a custom-trained PyTorch CNN with EAR calculation on dlib 68-point facial landmarks. Added CLAHE and gamma preprocessing, per-user calibration, and majority-vote smoothing to reduce false alarms at 30+ FPS.",
      technology: "Python · PyTorch · OpenCV · dlib · MediaPipe · Telegram Bot API",
      outcome: "Runs at 30+ FPS with Telegram alerts including snapshot and location, plus a Pygame audio alarm.",
      href: "https://github.com/sisodiyaRajdeepsinh/driver-drowsiness-detection",
    },
    {
      index: "02",
      title: "Hand Gesture Recognition System",
      category: "Computer Vision",
      year: "2026",
      image: "/hand-gesture-illustration.jpg",
      summary: "Maps 10+ hand gestures to OS-level actions using MediaPipe landmarks and temporal smoothing.",
      approach: "Built a real-time application mapping 10+ gestures to volume, brightness, media, and screenshot controls. The modular, config-driven architecture separates tracking, classification, system control, and UI overlay, with temporal smoothing to remove gesture flicker.",
      technology: "Python · MediaPipe · OpenCV · NumPy",
      outcome: "Temporal smoothing removes gesture flicker and keeps hands-free operating-system controls practical in real time.",
      href: "https://github.com/sisodiyaRajdeepsinh/hand-gesturerecognition-opencv",
    },
    {
      index: "03",
      title: "Vedcool ERP",
      category: "ERP / Quality Assurance",
      year: "2026",
      role: "Junior QA Analyst / Software Tester",
      image: "/vedcool-logo.png",
      isLogo: true,
      summary: "Tested a web-based and Android-based education management ERP platform, focusing on functionality, role-based access, API validation, database testing, and overall application quality.",
      approach: "Performed end-to-end manual quality assurance as Junior QA Analyst / Software Tester across web and Android workflows—designing positive and negative test cases, validating Super Admin, Admin, Teacher, and Student role permissions, testing APIs in Postman, verifying data integrity with SQL, and running cross-browser compatibility checks.",
      contributions: [
        "Tested web and Android applications across education management workflows.",
        "Created and executed positive and negative test cases.",
        "Performed role-based access testing for Super Admin, Admin, Teacher, and Student.",
        "Identified, documented, and tracked bugs using Azure DevOps.",
        "Performed API testing using Postman and database testing using SQL.",
        "Performed cross-browser compatibility testing, reported functional issues, and verified bug fixes.",
      ],
      technology: "Manual Testing · Azure DevOps · Postman · SQL · Android Testing · Web Testing",
      outcome: "Improved release stability by identifying and tracking functional issues in Azure DevOps, validating bug fixes, and ensuring reliable role-based, API, and database behavior across platforms.",
    },
  ],
  skills: [
    { title: "Industrial IoT", items: ["OPC UA (asyncua)", "MQTT", "TCP", "ThingsBoard", "Client-server data exchange", "Monitoring dashboards"] },
    { title: "Languages", items: ["Python", "Java", "C++", "SQL"] },
    { title: "AI / ML", items: ["PyTorch", "Scikit-learn", "OpenCV", "MediaPipe", "dlib", "NumPy", "Pandas", "LLM", "RAG", "Prompt engineering"] },
    { title: "Backend & Data", items: ["REST APIs", "JSON", "Flask / FastAPI (basics)", "PostgreSQL", "Telegram Bot API", "Power BI", "Azure Cognitive Services"] },
    { title: "Core CS & Quality", items: ["Data Structures & Algorithms", "OOP", "Design Patterns", "SOLID", "Agile / Scrum", "Unit Testing", "CI/CD fundamentals", "Manual testing", "API testing", "Database testing", "Cross-browser testing"] },
    { title: "Tools", items: ["Git", "GitHub", "Docker", "Docker Compose", "VS Code", "Jupyter", "PyCharm", "Postman", "Azure DevOps", "Notion"] },
  ],
  timeline: [
    { date: "May 2023", title: "Diploma in Computer Engineering", org: "SAL Institute of Diploma Studies · GTU", logo: "/company-logos/sal-institute.png", meta: "CGPA 8.35" },
    { date: "2025", title: "Microsoft Data & AI Intern", org: "GTU + Microsoft · Online", logo: "/company-logos/microsoft.png", meta: "Completed a 78-hour program covering Azure AI, NLP, Generative AI, and Power BI; built projects with Azure Cognitive Services APIs and Power BI dashboards." },
    { date: "Jan – Apr 2026", title: "Python / AI-ML Developer Intern", org: "Kody Technolab Ltd · Ahmedabad", logo: "/company-logos/kody-technolab.png", meta: "Engineered and integrated Python ML pipelines into production systems using modular code within Agile sprints; wrote reusable preprocessing, feature-engineering, and model-evaluation modules; collaborated with software and product teams and participated in code reviews." },
    { date: "May 2026", title: "B.E. Computer Engineering", org: "SAL Institute of Technology & Engg. Research · GTU", logo: "/company-logos/sal-institute.png", meta: "CGPA 7.70" },
    { date: "Jun – Jul 2026", title: "AI/ML Intern", org: "QSkill · Squarcell Resource India Pvt. Ltd. (SR India) · Virtual", logo: "/company-logos/qskill.png", meta: "1-month virtual, unpaid internship from 1 June to 1 July 2026 focused on learning, skill development, and hands-on AI/ML experience. Selection letter dated 30 May 2026." },
    { date: "Aug – Nov 2026", title: "Junior QA Analyst", org: "Webito Infotech · Ahmedabad", logo: "/company-logos/webito-infotech.png", meta: "Tested the Vedcool ERP across web, Android, and iOS; designed positive and negative cases; ran a 10-day sprint of 105 cases; tested HRMS, academics, admission, finance, library, communication, and operations; performed API, SQL database, cross-browser, role-based access, analytics, and security testing; tracked defects in Azure DevOps." },
    { date: "Nov 2026 – Present", title: "IIoT Trainee", org: "PIMA Controls Pvt. Ltd. · Ahmedabad", logo: "/company-logos/pima-controls.png", meta: "Working on a machine-data acquisition and real-time monitoring prototype: developed a Python simulator for temperature, RPM, pressure, and vibration; worked with asyncua OPC UA server-client communication, MQTT telemetry to ThingsBoard, Docker-based environments, PostgreSQL synchronisation, PlantWiz integration research, Docker Compose, Apache Kafka, documentation, and SOPs.", current: true },
  ],
  education: [
    { title: "B.E. Computer Engineering", org: "SAL Institute of Technology & Engineering Research · GTU", meta: "May 2026 · CGPA 7.70" },
    { title: "Diploma in Computer Engineering", org: "SAL Institute of Diploma Studies · GTU", logo: "/company-logos/sal-institute.png", meta: "May 2023 · CGPA 8.35" },
  ],
  credentials: [
    { title: "Microsoft Azure AI", org: "GTU + Microsoft Data & AI Program", meta: "78 hours" },
    { title: "Python Programming", org: "Microsoft & Skill India Digital Hub", meta: "40 hours" },
    { title: "Poster Presenter", org: "ISTE TECHFEST 2K25", meta: "State-level technical event · Jan 2025" },
    { title: "Vice President", org: "ABVP, SAL Diploma Unit", meta: "2020 – 2023 · Student-faculty liaison and event coordination" },
  ],
} as const;

export type Project = (typeof portfolio.projects)[number];
