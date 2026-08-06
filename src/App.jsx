import './App.css'
import Main from './main/main-content.jsx';
function Header() {
  return (
    <header>
      <a href="#" id="headertxt">Gustavo Pereira</a>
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
  return <div className="home">
    <section className="home-content">
      <div className="home-text">
      <h1>Gustavo Pereira Developer</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
        </p>
        </div>
        <img className="home-image" src={'./src/assets/Foto_perfil.jpeg'} alt="Home image" />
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
      <h2>Sobre mim</h2>
      <div className="about-content">
        <AboutContent title="Sobre mim" text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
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
      <p>Copyright 2026 Minha Página</p>
    </footer>
  );
}
function App(){
  return (
    <>
    <div className="inicio-container">
    <Header />
    <Home />
    <AboutMe />
    </div>
    <Main />
    <Footer />
    </>
  );
}
export default App;
