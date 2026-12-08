import logo from '../assets/logo.png'
function Header() {
  return (
    <header className="header">
      <img className="logo" src={logo} alt="Logo da SENDA" />

      <nav className="nav">
        <a href="#inicio">Início</a>
        <a href="#tradicoes">Tradições</a>
        <a href="#produtos">Produto</a>
        <a href="#sobre">Sobre</a>
      </nav>
    </header>
  )
}

export default Header