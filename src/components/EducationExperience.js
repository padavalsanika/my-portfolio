

import React from "react";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";
import "./EducationExperience.css";

const EducationExperience = () => {
  return (
    <section className="timeline-section" id="education-experience">
      <h2 className="section-title">Education & Experience</h2>

      <div className="timeline">
        {/* Education */}
        <div className="timeline-item">
          <div className="timeline-icon education">
            <FaGraduationCap />
          </div>
          <div className="timeline-content">
            <h3>B.Tech - Computer Science and Engineering</h3>
            <span className="timeline-date">2022 - 2025 || CGPA - 7.82</span>
            <p>Shivaji University Kolhapur</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-icon education">
            <FaGraduationCap />
          </div>
          <div className="timeline-content">
            <h3>Diploma - Computer Engineering</h3>
            <span className="timeline-date">2019 - 2021 || Percentage- 85.09%</span>
            <p>Dr. Bapuji Salinkhe Institute of Engineering And Technology Kolhapur</p>
          </div>
        </div>

        {/* Experience */}
        <div className="timeline-item">
          <div className="timeline-icon experience">
            <FaBriefcase />
          </div>
          <div className="timeline-content">
            <h3>web developer/designer</h3>
            <span className="timeline-date">Jun 2025 - Sep 2025</span>
            <p>Developed and styled responsive web pages using HTML5, CSS3, Bootstrap , and JavaScript</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-icon experience">
            <FaBriefcase />
          </div>
          <div className="timeline-content">
            <h3>FrontEnd Developer Intern</h3>
            <span className="timeline-date">August 2025 - Currently working</span>
            <p>Working at CODEMERIT.Contributed to analysis, design, and bug fixing for modern web applications.Worked with HTML5, CSS, TypeScript, Angular, and applied software engineering principles.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationExperience;

