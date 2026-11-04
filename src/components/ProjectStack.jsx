
import { useState } from 'react';

const projects = [
  {
    title: 'RuralCare',
    category: 'Cloud-Based Web Application',
    description:
      'A hospital discovery platform that uses Dijkstra’s shortest path algorithm to help users find nearby hospitals, with ambulance assistance. Explored AWS RDS for managed database deployment using MariaDB.',
    tech: 'HTML · CSS · JavaScript · AWS RDS · MariaDB',
    github: 'https://github.com/codesbyshreya/RuralCare',
  },
  {
    title: 'QueueWise',
    category: 'Full-Stack Web Application',
    description:
      'A college service queue management system designed to organise student services and manage waiting queues, deployed using Aiven and Render.',
    tech: 'Node.js · Express.js · MySQL · Aiven · Render',
  },
  {
    title: 'GradeLens',
    category: 'Java Web Application',
    description:
      'A servlet-based academic application focused on managing and tracking student performance.',
    tech: 'Java · Servlet · HTML',
    github: 'https://github.com/codesbyshreya/GradeLens',
  },
  {
    title: 'RS Restro',
    category: 'Frontend Development',
    description:
      'My first frontend project — a responsive restaurant website built to explore web design, page layouts, and interactive elements.',
    tech: 'HTML · CSS · JavaScript',
    github: 'https://github.com/codesbyshreya/RS_Restro',
  },
  {
    title: 'Counter Website',
    category: 'Currently in Development',
    description:
      'An interactive counter website built while exploring JavaScript DOM manipulation. Currently under development.',
    tech: 'HTML · CSS · JavaScript',
    github: 'https://github.com/codesbyshreya/Counter_website',
  },
];

function ProjectStack() {
  const [activeIndex, setActiveIndex] = useState(-1);

  const handleNext = () => {
    setActiveIndex((current) =>
      current >= projects.length - 1 ? -1 : current + 1
    );
  };

  const currentProject =
    activeIndex === -1 ? null : projects[activeIndex];

  return (
    <div className="project-showcase">

      <div className="project-stack" onClick={handleNext}>

        <div className="stack-card stack-card--back"></div>
        <div className="stack-card stack-card--middle"></div>

        <div className="stack-card stack-card--front">

          <span className="project-bg-number">
            {activeIndex === -1
              ? '00'
              : `0${activeIndex + 1}`}
          </span>

          {currentProject ? (
            <div className="project-details" key={activeIndex}>

              <span className="project-category">
                {currentProject.category}
              </span>

              <h3>{currentProject.title}</h3>

              <p className="project-description">
                {currentProject.description}
              </p>

              <p className="project-tech">
                {currentProject.tech}
              </p>

              {currentProject.github && (
                <a
                  href={currentProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github"
                  onClick={(e) => e.stopPropagation()}
                >
                  View on GitHub ↗
                </a>
              )}

              <span className="project-next">
                CLICK TO EXPLORE NEXT ↗
              </span>

            </div>
          ) : (
            <div className="project-cover">

              <span className="project-category">
                SELECTED WORK · 2026
              </span>

              <h3>Ideas into<br />Experiences.</h3>

              <p>
                A collection of projects, experiments
                and things I've built along the way.
              </p>

              <span className="project-next">
                CLICK TO EXPLORE ↗
              </span>

            </div>
          )}

        </div>

      </div>

      <div className="project-progress">

        <span>
          {activeIndex === -1
            ? '00'
            : `0${activeIndex + 1}`}
        </span>

        <div className="project-progress-track">
          <div
            className="project-progress-fill"
            style={{
              width: `${activeIndex === -1
                ? 0
                : ((activeIndex + 1) / projects.length) * 100
                }%`,
            }}
          ></div>
        </div>

        <span>0{projects.length}</span>

      </div>

    </div>
  );
}

export default ProjectStack;
