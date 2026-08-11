const trackDetails = {
    cs: {
        title: "Computer Science & Full Stack Engineering",
        summary: "High demand pathway focusing on scalable web systems, backend services, cloud architecture, and modern frontend frameworks.",
        roadmap: [
            "Year 1: Master C/C++, Java Fundamentals, Data Structures & Object-Oriented Principles.",
            "Year 2: Database Systems (MySQL, SQL), Web Basics (HTML5, CSS3, JavaScript ES6+), & Git/GitHub.",
            "Year 3: Advanced Backend (Spring Boot, REST APIs, Hibernate JPA), React.js, & Unit Testing.",
            "Year 4: Cloud Services (AWS / GCP), Microservices, Agile System Design, & Capstone Project."
        ],
        roles: ["Java Full Stack Developer", "Backend Engineer", "Frontend Developer", "Cloud Solutions Architect"]
    },
    data: {
        title: "Data Science & AI / ML Engineering",
        summary: "Specialized pathway analyzing enterprise data, training machine learning prediction models, and deploying NLP chatbots.",
        roadmap: [
            "Year 1: Python Programming, Linear Algebra, Probability, & Data Analysis Libraries (Pandas, NumPy).",
            "Year 2: Exploratory Data Analysis, Data Visualization (Matplotlib, Seaborn), & SQL Databases.",
            "Year 3: Machine Learning Algorithms (Logistic Regression, Decision Trees, Scikit-Learn).",
            "Year 4: Deep Learning, Natural Language Processing (NLP), & Streamlit / Flask Model Deployment."
        ],
        roles: ["Data Analyst", "Machine Learning Engineer", "AI Research Scientist", "Data Engineer"]
    },
    health: {
        title: "Healthcare & Medical Technology",
        summary: "Interdisciplinary track combining medical diagnostics, ML health prediction systems, and clinical healthcare software.",
        roadmap: [
            "Year 1: Medical Informatics, Biological Systems, & Programming Foundations.",
            "Year 2: Health Data Analytics, Electronic Health Record (EHR) Systems, & Compliance Standards.",
            "Year 3: AI Diagnostic Tools (Maternal Risk Prediction, Diabetes Risk Systems).",
            "Year 4: Healthcare App Deployment, Clinical Validation, & Regulatory Frameworks."
        ],
        roles: ["Healthcare IT Specialist", "Medical Data Analyst", "Bioinformatics Software Dev"]
    },
    business: {
        title: "Product & Tech Management",
        summary: "Leadership track bridging technical engineering teams with business product strategy and user experience design.",
        roadmap: [
            "Year 1: Systems Analysis, Business Fundamentals, & Communication Skills.",
            "Year 2: Agile & Scrum Methodologies, Software Engineering Lifecycle, & Requirements Gathering.",
            "Year 3: UI/UX Wireframing (Figma), User Research, & Product Metrics Analytics.",
            "Year 4: Agile Product Release Management, Stakeholder Communication, & Capstone Presentation."
        ],
        roles: ["Associate Product Manager", "Scrum Master / Agile Coach", "Technical Business Analyst"]
    }
};

function showTrackDetails(trackKey) {
    const track = trackDetails[trackKey];
    if (!track) return;

    document.getElementById("modalTrackTitle").textContent = track.title;
    document.getElementById("modalTrackContent").innerHTML = `
        <p style="color: #475569; margin-bottom: 1rem;">${track.summary}</p>
        <h4 style="margin-bottom: 0.5rem; color: #0f172a;">📍 Recommended 4-Year Milestones:</h4>
        <ul>
            ${track.roadmap.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <h4 style="margin-top: 1rem; margin-bottom: 0.5rem; color: #0f172a;">💼 Target Career Roles:</h4>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            ${track.roles.map(r => `<span style="background: #eff6ff; color: #2563eb; padding: 0.2rem 0.6rem; border-radius: 0.3rem; font-size: 0.85rem; font-weight: 600;">${r}</span>`).join('')}
        </div>
    `;
    document.getElementById("roadmapModal").classList.add("active");
}

function closeRoadmapModal() {
    document.getElementById("roadmapModal").classList.remove("active");
}

function answerQuiz(qNum, trackKey) {
    const track = trackDetails[trackKey];
    document.getElementById("quizContainer").style.display = "none";
    document.getElementById("resultTrackTitle").textContent = track.title;
    document.getElementById("resultDesc").textContent = track.summary;
    document.getElementById("quizResult").style.display = "block";
}

function resetQuiz() {
    document.getElementById("quizResult").style.display = "none";
    document.getElementById("quizContainer").style.display = "block";
}
