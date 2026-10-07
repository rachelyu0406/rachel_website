import React from "react";
import "../styles/Skills.css";
import FadeInSection from "./FadeInSection";

const skills = ["Python", "C/C++", "Go", "TypeScript", "React", "PyTorch"];

const Skills = () => {
  return (
    <div id="skills">
      <FadeInSection>
        <div className="section-header ">
          <span className="section-title">4. skills</span>
        </div>
        <div className="skills-content">
          <div className="skills-description">
            Here are some technologies I have been working with:
          </div>
          <ul className="skills-grid">
            {skills.map((skill, i) => (
              <FadeInSection key={skill} delay={(i + 1) * 100 + "ms"}>
                <li>{skill}</li>
              </FadeInSection>
            ))}
          </ul>
        </div>
      </FadeInSection>
    </div>
  );
};

export default Skills;
