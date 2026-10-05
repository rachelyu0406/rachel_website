import React from "react";
import "../styles/Projects.css";
import FadeInSection from "./FadeInSection";
import { Carousel } from "react-bootstrap";
import ExternalLinks from "./ExternalLinks";

const projects = [
  {
    title: "SketchCritic",
    desc: "FPGA drawing tablet built on a custom five-stage pipelined CPU in Verilog, featuring bypass logic, memory-mapped VGA/PS/2 I/O, assembly drawing controls, undo/clear, and stack-based DFS flood fill on an 80x60 VGA canvas.",
    techStack: ["Python", "MediaPipe", "Machine Learning"],
    link: "https://github.com/rachelyu0406/SketchCritic",
    images: [
      "/assets/projects/perfect_drawing_result.png",
      "/assets/projects/drawing_result.png",
    ],
  },
  {
    title: "JR Paint",
    desc: "FPGA drawing tablet built on a custom five-stage pipelined CPU in Verilog, featuring bypass logic, memory-mapped VGA/PS/2 I/O, assembly drawing controls, undo/clear, and stack-based DFS flood fill on an 80x60 VGA canvas.",
    techStack: ["Verilog", "Assembly", "FPGA"],
    link: "https://github.com/rachelyu0406/JR-Paint",
    images: [
      "/assets/projects/gameIcon.jpeg",
      "/assets/projects/drawing2.jpeg",
    ],
  },
];

const Projects = () => {
  return (
    <div id="projects">
      <div className="section-header ">
        <span className="section-title">2. projects</span>
        <a
          href="https://github.com/rachelyu0406"
          className="explore-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          View all projects
        </a>
      </div>

      <div className="project-showcase-list">
        {projects.map((project, i) => (
          <FadeInSection key={project.title} delay={(i + 1) * 100 + "ms"}>
            <section className="project-showcase">
              <div className="project-showcase-media">
                <Carousel interval={null} className="project-image-carousel">
                  {project.images.map((image, imageIndex) => (
                    <Carousel.Item key={image}>
                      <img
                        src={image}
                        alt={`${project.title} screenshot ${imageIndex + 1}`}
                        className="project-showcase-image"
                      />
                    </Carousel.Item>
                  ))}
                </Carousel>
              </div>

              <div className="project-showcase-copy">
                <div className="project-showcase-heading">
                  <h3>{project.title}</h3>
                  <ExternalLinks githubLink={project.link} />
                </div>
                <div className="project-floating-card">{project.desc}</div>
                <div className="project-tech-list">
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </section>
          </FadeInSection>
        ))}
      </div>
    </div>
  );
};

export default Projects;
