import React from "react";

import "../styles/SidebarNav.css";
import FadeInSection from "./FadeInSection";

import { useMediaQuery } from "@mui/material";

const SidebarNav = () => {
  const isMobile = useMediaQuery("(max-width: 800px)");
  const links = [
    <a key="1" href="/#intro"><span className="nav-slash">hi.</span>home</a>,
    <a key="2" href="/#about"><span className="nav-slash">0.</span>about</a>,
    <a key="3" href="/#experience"><span className="nav-slash">1.</span>experience</a>,
    <a key="4" href="/#projects"><span className="nav-slash">2.</span>projects</a>,
    <a key="5" href="/#art"><span className="nav-slash">3.</span>art</a>,
    <a key="6" href="/#skills"><span className="nav-slash">4.</span>skills</a>
  ];

  return (
    <div className="sidebar-nav">
      {!isMobile && (
        <div className="sidebar-links">
          {links.map((link, i) => (
            <FadeInSection key={i} delay={(i + 1) * 100 + "ms"}>
              <div>{link}</div>
            </FadeInSection>
          ))}
        </div>
      )}
    </div>
  );
};

export default SidebarNav;
