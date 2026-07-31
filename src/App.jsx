import './App.css'
function Header() {
  return (
    <header>
      <a href="#" id="headertxt">Gustavo Pereira</a>
      <nav className="nav-list">
        <ul className="ul-list">
          <li><a href="#Home">Home</a></li>
          <li><a href="#AboutMe">Sobre</a></li>
          <li><a href="#Main">Projetos</a></li>
          <li><a href="#Footer">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}
function Home(){
  return (
    <section className="home">
      <h2>Bem-vindo à nossa página</h2>
      <p>Esta é a página inicial da nossa aplicação.</p>
    </section>
    
  );
}
function AboutMe(){
  return (
    <section className="about">
      <h2>Sobre nós</h2>
      <p>Esta é a página sobre nós.</p>
    </section>
  );
}
function Main() {
  return (
    <>
    <section className="main">
    </section>
    </>
  );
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
    <Header />
    <Home />
    <AboutMe />
    <Main />
    <Footer />
    </>
  );
}
export default App;
