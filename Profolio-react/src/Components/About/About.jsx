import "./About.css";

const About = () => {
  const experience = [
    {
      period: "Present",
      title: "Intern Software Engineer",
      institution: "Printcare PLC",
      details:
        "Building workflow automation and internal tools with n8n, Python and React, including the PO Tracker purchase-order verification platform.",
    },
    {
      period: "Present",
      title: "Founder & Developer",
      institution: "Naari – Sri Lankan Saree E-Commerce Store",
      details:
        "Built and run naarilk.com from scratch with Laravel, Livewire, MySQL and Tailwind CSS.",
    },
  ];

  const education = [
    {
      period: "2024 - Present",
      title: "BSc (Hons) Computer Science",
      institution: "University of Westminster | IIT",
      details:
        "Second Year - Studying OOP, Database Systems, Server-side Web Development, Algorithms and the Software Development Group Project. Passed all 6 first-year modules (120 credits).",
    },
    {
      period: "2023 - 2024",
      title: "Foundation Certificate",
      institution: "IIT Campus",
      details: "Completed foundation course in computing fundamentals",
    },
    {
      period: "2009 - 2022",
      title: "Primary & Secondary Education",
      institution: "Good Shepherd Convent – Kotahena",
      details: "G.C.E. O/L: A5, B2, C2 | G.C.E. A/L completed",
    },
  ];

  const achievements = [
    "UoW Problem Solving International Hackathon 2025 - Team Leader",
    "Code Golf 2024 Participant - Problem Solving Skills",
    "Vice President PR - Wattala Toastmasters Club (2026 - Present)",
    "Assistant PR - Wattala Toastmasters Club (2025)",
    "Toastmasters Speech Contest Participant",
    "IEEE Student & Computer Society Member - IIT (2025 - Present)",
    "ModelX 2025 Participant",
    "Cutting Edge 2025 Volunteer",
    "CMJD Professional Certification - IJSE Campus",
  ];

  const certifications = [
    "Python Course - IIT Campus",
    "Cyber Security and Networking Course - IIT Campus",
    "CMJD Professional (Comprehensive Master Java Developer) - IJSE Campus",
    "IT and English Diploma - Esoft Metro Campus",
    "Web Design for Beginners - University of Moratuwa",
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-header">
          <span className="section-tag">Get To Know</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A passionate developer on a journey to create meaningful digital experiences
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className="about-intro glass-card">
              <h3>Who I Am</h3>
              <p>
                I am a Computer Science undergraduate at the <strong>University of
                Westminster</strong> (in collaboration with IIT) and an <strong>Intern
                Software Engineer at Printcare PLC</strong>, with hands-on experience in
                full-stack web development using <strong>Laravel</strong>, <strong>PHP</strong>,
                <strong> MySQL</strong>, <strong>React</strong>, <strong>Next.js</strong>,
                <strong> Node.js</strong> and <strong>FastAPI</strong>.
              </p>
              <p>
                I am the founder of <strong>Naari</strong>, a Sri Lankan saree e-commerce
                store I built from scratch, including a live data migration from
                <strong> MongoDB</strong> to <strong>MySQL</strong>. At Printcare, I work on
                workflow automation and internal tools using <strong>n8n</strong>,
                <strong> Python</strong> and <strong>React</strong>.
              </p>
              <p>
                I focus on clean, well-tested code and user-friendly design, and I keep
                learning modern web technologies and industry practices. As
                <strong> Vice President PR of the Wattala Toastmasters Club</strong> and a team
                leader on academic projects and hackathons, I bring strong communication
                and leadership skills to collaborative engineering teams.
              </p>
              <div className="about-tags">
                <span className="tag">Full-Stack Development</span>
                <span className="tag">React.js</span>
                <span className="tag">Next.js</span>
                <span className="tag">Laravel</span>
                <span className="tag">Node.js</span>
                <span className="tag">FastAPI</span>
                <span className="tag">n8n Automation</span>
                <span className="tag">UI/UX Design</span>
                <span className="tag">Problem Solving</span>
              </div>
            </div>

            <div className="certifications-section">
              <h3>Professional Qualifications</h3>
              <ul className="certifications-list">
                {certifications.map((cert, index) => (
                  <li key={index}>
                    <span className="cert-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="8" r="7"></circle>
                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                      </svg>
                    </span>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-right">
            <div className="about-education">
              <h3>Experience</h3>
              <div className="education-timeline">
                {experience.map((exp, index) => (
                  <div key={index} className="education-item glass-card">
                    <div className="education-period">{exp.period}</div>
                    <h4 className="education-title">{exp.title}</h4>
                    <p className="education-institution">{exp.institution}</p>
                    <p className="education-details">{exp.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-education">
              <h3>Education Journey</h3>
              <div className="education-timeline">
                {education.map((edu, index) => (
                  <div key={index} className="education-item glass-card">
                    <div className="education-period">{edu.period}</div>
                    <h4 className="education-title">{edu.title}</h4>
                    <p className="education-institution">{edu.institution}</p>
                    <p className="education-details">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="achievements-section">
              <h3>Achievements & Activities</h3>
              <ul className="achievements-list">
                {achievements.map((achievement, index) => (
                  <li key={index}>
                    <span className="achievement-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                      </svg>
                    </span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <a href="/Portfolio/Shenori%20Resume.pdf" className="btn-primary" download>
            Download CV
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
