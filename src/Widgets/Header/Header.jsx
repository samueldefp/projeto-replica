import "./Header.css";
import logoNetflix from "../../assets/logo-netflix.webp";

function Header() {
  return (
    <header className="header-container">
      <img src={logoNetflix} alt="Logotipo da Netflix" className="logo-img" />
      <div className="header-actions">
        <select className="language-select">
          <option>Português</option>
          <option>English</option>
        </select>
        <a href="https://www.netflix.com/login" className="login-button">
          Entrar
        </a>
      </div>
    </header>
  );
}
export default Header;
