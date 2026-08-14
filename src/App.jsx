import { useState } from "react";
import Header from "./componentes/Header";
import Hero from "./componentes/Hero";
import Brand from "./componentes/Brand";

const destinations = [
  {
    category: "01 — Natureza",
    title: (
      <>
        Parque Nacional
        <br />
        de Ubajara
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1200&q=85",
    alt: "Paisagem de serra verde",
    featured: true,
  },
  {
    category: "02 — Aventura",
    title: (
      <>
        Gruta de
        <br />
        Ubajara
      </>
    ),
    image:
      "https://acdmin.com.br/wp-content/uploads/2025/12/IMG-BLOG-GTU-115-1024x576.webp",
    alt: "Interior de uma gruta",
  },
  {
    category: "03 — Paisagens",
    title: (
      <>
        Cachoeira
        <br />
        do Frade
      </>
    ),
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=85",
    alt: "Cachoeira em meio à floresta",
  },
];

const stats = [
  ["563 m", "de altitude"],
  ["40 km²", "de parque nacional"],
  ["20+", "trilhas e atrativos"],
  ["4 estações", "para se encantar"],
];
const seasons = [
  [
    "01",
    <>
      Maio a<br />
      Agosto
    </>,
    "Verde exuberante, cachoeiras intensas e clima agradável para explorar.",
    "Estação das águas",
  ],
  [
    "02",
    <>
      Setembro a<br />
      Novembro
    </>,
    "Dias ensolarados, trilhas secas e a serra revelando os melhores mirantes.",
    "Tempo de aventura",
  ],
  [
    "03",
    <>
      Dezembro a<br />
      Abril
    </>,
    "O charme da serra em dias mais frescos, com ritmo tranquilo e acolhedor.",
    "Clima de descanso",
  ],
];

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="intro section" id="sobre">
          <p className="eyebrow dark">Descubra o essencial</p>
          <div className="intro-grid">
            <h2>
              A natureza tem
              <br />
              outro ritmo por aqui.
            </h2>
            <div>
              <p>
                Ubajara é feita de encontros: o verde intenso da serra, a força
                das águas e a hospitalidade de quem vive perto da natureza.
              </p>
              <a className="text-link dark-link" href="#experiencias">
                Mais sobre a cidade <span>→</span>
              </a>
            </div>
          </div>
          <div className="stats">
            {stats.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="destinations section" id="destinos">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Para começar a viagem</p>
              <h2>Destinos que deixam marca.</h2>
            </div>
            <a className="outline-button" href="#planeje">
              Ver todos <span>↗</span>
            </a>
          </div>
          <div className="cards">
            {destinations.map(({ category, title, image, alt, featured }) => (
              <article
                className={`destination-card ${featured ? "large-card" : ""}`}
                key={category}
              >
                <img src={image} alt={alt} />
                <div className="card-content">
                  <p>{category}</p>
                  <h3>{title}</h3>
                  <a href="#planeje" aria-label={`Ver ${alt}`}>
                    ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="experience" id="experiencias">
          <div className="experience-photo" />
          <div className="experience-content">
            <p className="eyebrow">Do seu jeito</p>
            <h2>
              Viva Ubajara
              <br />
              <em>por inteiro.</em>
            </h2>
            <p>
              Seja em uma caminhada entre as árvores, um mergulho de cachoeira
              ou uma mesa com sabores locais, cada roteiro revela uma nova
              paisagem.
            </p>
            <a href="#planeje" className="primary-button light">
              Encontre sua experiência <span>→</span>
            </a>
          </div>
        </section>
        <section className="guide section" id="clima">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Planeje sem pressa</p>
              <h2>A sua melhor temporada.</h2>
            </div>
            <p className="guide-note">
              Temperaturas amenas e um cenário vivo o ano inteiro.
            </p>
          </div>
          <div className="season-grid">
            {seasons.map(([number, title, description, label], index) => (
              <article
                className={index === 1 ? "featured-season" : ""}
                key={number}
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <b>{label}</b>
              </article>
            ))}
          </div>
        </section>
        <section className="cta" id="planeje">
          <p className="eyebrow">Sua próxima história começa aqui</p>
          <h2>
            Pronto para sentir
            <br />
            <em>Ubajara?</em>
          </h2>
          <a
            className="primary-button light"
            href="mailto:turismo@ubajara.ce.gov.br"
          >
            Começar a planejar <span>→</span>
          </a>
        </section>
      </main>
      <footer>
        <Brand />
        <p>Descubra. Explore. Viva.</p>
        <span>© 2026 Turismo de Ubajara</span>
      </footer>
    </>
  );
}

export default App;
