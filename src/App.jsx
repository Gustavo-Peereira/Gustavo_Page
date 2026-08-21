import './App.css'
import Main from './main/main-content.jsx';
import Foto_perfil from './assets/Foto_perfil.jpeg';
import { useEffect, useRef } from 'react';

function Header() {
  return (
    <header>
      <section className="header-content">
      <a href="#" className="headertxt" >Gustavo Pereira</a>
      </section>
      <nav className="nav-list">
        <ul className="ul-list">
          <li><a href="#">Home</a></li>
          <li><a href="#">Sobre</a></li>
          <li><a href="#">Projetos</a></li>
          <li><a href="#">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}

function Home(){
  const contentRef = useRef(null);
  useEffect(() => {
    const header = document.querySelector('header');
    const content = contentRef.current;
    if (!header || !content) return;

    const updateOffset = () => {
      content.style.marginTop = `${header.offsetHeight}px`;
    };
    updateOffset();
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, []);

  return <div className="home">
    <section ref={contentRef} className="home-content">
      <div className="home-text">
      <h1>Gustavo Pereira Developer</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        </p><p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        </p>

        </div>
        <img className="home-image" src={Foto_perfil} alt="Home image" />
    </section>
  </div>
}

function AboutContent({title, text}){
  return <div className="about-content-item">
  <h3>{title}</h3>
  <p>{text}</p>
  </div>
}

function AboutMe(){
  return <>
    <section className="about">
      <div className="about-title">
        <hr />
        <div className="div-about-h2">
      <h2>Sobre mim</h2>
      </div>
      </div>
      <div className="about-content">
        <AboutContent  title="Sobre mim" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          " />
        <AboutContent title="Sobre mim" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          " />
        <AboutContent title="Sobre mim" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          " />
      </div>
    </section>

    </>
}

function Footer(){
  return (
    <footer>
      <div className="footer-content">
        <a href="https://www.linkedin.com/in/gustavo-pereira-de-souza-b5bb70289/" className="footer-link">LinkedIn</a>
        <a href="https://github.com/Gustavo-Peereira" className="footer-link">GitHub</a>
       
        <a href="mailto:gupesouza0@gmail.com" className="footer-link">Email</a>
        <a href="tel:+5511961301939" className="footer-link">Telefone</a>
      </div>
      <div className="footer-copyright">
        <p>Copyright 2026 Minha Página</p>
      </div>
    </footer>
  );
}

function App(){
  return (
    <>    
    <Header />
    <Home />
    <AboutMe />
    <Main />
    <Footer />
    </>
  );
}

export default App;
