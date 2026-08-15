import '../App.css';
import { useState } from 'react';

const projects = [
    {
        id: 0,
        title: 'Projeto 1',
        image: 'https://via.placeholder.com/150',
        link: 'https://www.google.com',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
    },
    {
        id: 1,
        title: 'Projeto 2',
        image: 'https://via.placeholder.com/150',
        link: 'https://www.google.com',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
    },
    {
        id: 2,
        title: 'Projeto 3',
        image: 'https://via.placeholder.com/150',
        link: 'https://www.google.com',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
    },
    {
        id: 3,
        title: 'Projeto 4',
        image: '/',
        link: 'https://www.google.com',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
    }
];

function ProjectContent({ currentProject, setCurrentProject }) {
  const [direction, setDirection] = useState('next');
  const project = projects[currentProject];

  const goNext = () => {
    setDirection('next');
    setCurrentProject((p) => (p === projects.length - 1 ? 0 : p + 1));
  };

  const goPrev = () => {
    setDirection('prev');
    setCurrentProject((p) => (p === 0 ? projects.length - 1 : p - 1));
  };

  return (
    <div className="project-content">
      <button type="button" className="project-content-btn" onClick={goPrev}>
        Previous
      </button>

      <div className="project-content-container">
        <div
          key={currentProject}
          className={`project-content-item slide-${direction}`}
        >
          <div className="project-image">
            <a
              className="project-image-Git"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver no Github <i className="fa-brands fa-github"></i>
            </a>
            <img src={project.image} alt={project.title} />
          </div>

          <div className="project-Text">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        </div>
      </div>

      <button type="button" className="project-content-btn" onClick={goNext}>
        Next
      </button>
    </div>
  );
}

  function Main() {
    const [currentProject, setCurrentProject] = useState(0);
    return <>
      <section className="main">
      <h1>MEUS PROJETOS</h1>
      <ProjectContent currentProject={currentProject} setCurrentProject={setCurrentProject}/>
      </section>
  
      </>
  }
  export default Main;