export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <p className="eyebrow">Ceará, Brasil <span /> Serra da Ibiapaba</p>
        <h1>Um destino para<br /><em>respirar fundo.</em></h1>
        <p className="hero-copy">
          Entre grutas, cachoeiras e paisagens que parecem não ter fim, Ubajara
          convida você a desacelerar.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#destinos">Explorar destinos <span>↓</span></a>
          <a className="text-link" href="#sobre">Conheça Ubajara <span>→</span></a>
        </div>
      </div>
      <div className="hero-bottom">
        <p>Role para descobrir</p>
        <span className="scroll-line" />
        <div className="weather-chip">
          <span className="sun">☀</span>
          <span><b>24°</b><small>Parcialmente nublado</small></span>
        </div>
      </div>
    </section>
  );
}
