import "./Skills.css";
import { useTranslation } from "react-i18next";
import Javascript from "../assets/Javascript.webp";
import HTML from "../assets/HTML.webp";
import CSS from "../assets/CSS.webp";
import ReactLogo from "../assets/React.webp";
import MongoDB from "../assets/MongoDB.webp";
import Wordpress from "../assets/Wordpress.webp";
import MySQL from "../assets/MySQL.webp";
import NodeJS from "../assets/NodeJS.webp";
import Git from "../assets/Git.webp";
import CSharpLogo from "../assets/csharp.webp";
import UnityLogo from "../assets/unity.webp";
import docker from "../assets/docker.webp";
import python from "../assets/python.webp";
import neon from "../assets/neon.png";

// tools without an icon show a short text instead
const groups = [
  {
    key: "toolsFrontend",
    tools: [
      { name: "HTML", icon: HTML },
      { name: "CSS", icon: CSS },
      { name: "JavaScript", icon: Javascript },
      { name: "React", icon: ReactLogo },
    ],
  },
  {
    key: "toolsBackend",
    tools: [
      { name: "Node.js", icon: NodeJS },
      { name: "Python", icon: python },
      { name: "MySQL", icon: MySQL },
      { name: "MongoDB", icon: MongoDB },
      { name: "Postgres (Neon)", icon: neon },
    ],
  },
  {
    key: "toolsMobile",
    tools: [
      { name: "React Native", icon: ReactLogo },
      { name: "Unity", icon: UnityLogo },
      { name: "C#", icon: CSharpLogo },
    ],
  },
  {
    key: "toolsOther",
    tools: [
      { name: "Git / GitHub", icon: Git },
      { name: "Docker", icon: docker },
      { name: "Vercel", short: "▲" },
      { name: "WordPress", icon: Wordpress },
    ],
  },
];

function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills-section" className="section">
      <h2>Tools</h2>
      <div className="skill-groups">
        {groups.map((group) => (
          <div className="skill-group" key={group.key}>
            <h3>{t(group.key)}</h3>
            <ul>
              {group.tools.map(({ name, icon, short }) => (
                <li key={name}>
                  {icon ? (
                    <img loading="lazy" src={icon} alt="" width={32} height={32} />
                  ) : (
                    <span className="skill-short" aria-hidden="true">{short}</span>
                  )}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
