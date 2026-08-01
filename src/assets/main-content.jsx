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
        image: 'https://via.placeholder.com/150',
        link: 'https://www.google.com',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.'
    }
];

function ProjectContent({currentProject, setCurrentProject}){
    return <div className="project-content">
        <button className="project-content-btn" onClick={() => setCurrentProject((currentProject) => currentProject == 0? projects.length - 1 : currentProject - 1)}>Previous</button>
        
    <div className="project-content-container">
    {projects.map((project) => (( 
    <div key={project.id}>
    {currentProject === project.id && (
    <>
    <div className="project-image">
        <a href={project.link} target="_blank" rel="noopener noreferrer">Ver no Github <i className="fa-brands fa-github"></i></a> 
        <img src={project.image} alt="Project image" />
    </div>

    <div className="project-Text"> 
        <h3>{project.title}</h3>
        <p>{project.description}</p>
    </div>
    </>
    )}

    </div> //Fim do div do map 
     )) ) //Fim do map do ProjectContent
    } 
    </div>
    <button className="project-content-btn" onClick={() => setCurrentProject((currentProject) => currentProject == projects.length - 1? 0 : currentProject + 1)} >Next </button>

    </div> //Return do ProjectContent
    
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