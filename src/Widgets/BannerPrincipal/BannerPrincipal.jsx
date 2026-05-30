import "./BannerPrincipal.css";

function BannerPrincipal() {
  return (
    <main className="banner-container">
      <div className="banner-overlay"></div>

      <div className="banner-content">
        <p className="banner-title">Filmes, séries e muito</p>
        <p className="banner-title">mais, sem limites</p>
        <p className="banner-subtitle">
          A partir de R$ 20,90. Cancele quando quiser.
        </p>
        <p className="banner-text">
          Quer assistir? Informe seu email para criar ou reiniciar sua
        </p>
        <p className="banner-text">
            assinatura
        </p>

        <form className="email-form">
          <input
            type="email"
            placeholder="Email"
            className="email-input"
            required
          />
          <button type="submit" className="start-button">
            Vamos lá {'>'}
          </button>
        </form>
      </div>
    </main>
  );
}
export default BannerPrincipal;
