import React from "react";
import "../styles/Intro.css";
import { TypeAnimation } from "react-type-animation";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import FadeInSection from "./FadeInSection";

const Intro = () => {
  return (
    <div id="intro">
      <div className="intro-simulation">
        <img
          src="/assets/me2.jpg"
          alt="Rachel Yu"
          className="intro-profile-image"
        />
      </div>
      <div className="intro-block">
        <div className="intro-title">
          {"hi, this is "}
          <span className="intro-name">
            <TypeAnimation
              sequence={["rachel"]}
              wrapper="span"
              cursor={false}
              repeat={0}
            />
          </span>
          {"."}
          <span className="intro-cursor">|</span>
        </div>
        <FadeInSection>
          <div className="intro-desc">
            I’m a junior at Duke University studying Electrical &amp; Computer
            Engineering and Computer Science, based in Cary, North Carolina.
            I’m interested in building technology at the intersection of
            software, AI, and creative expression. My experience spans AI
            systems, machine learning and computer architecture.
          </div>
          <div className="intro-actions">
            <a
              href="/assets/resume/Rachel_Yu_Resume.pdf"
              className="intro-contact"
              target="_blank"
              rel="noopener noreferrer"
            >
              <DescriptionRoundedIcon />
              {" Resume"}
            </a>
            <a href="mailto:rachelyu0406@gmail.com" className="intro-contact">
              <EmailRoundedIcon />
              {" Say hi!"}
            </a>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
};

export default Intro;
