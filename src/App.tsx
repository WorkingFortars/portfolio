type ChipProps = { label: string };

function Chip({ label }: ChipProps) {
  return <span className="chip">{label}</span>;
}

type SkillCardProps = {
  title: string;
  chips: string[];
};

function SkillCard({ title, chips }: SkillCardProps) {
  return (
    <article className="card">
      <h4 className="cardTitle">{title}</h4>
      <div className="chipRow">
        {chips.map((c) => (
          <Chip key={c} label={c} />
        ))}
      </div>
    </article>
  );
}

type ProjectCardProps = {
  title: string;
  meta: string;
  description: string;
  bullets?: string[];
  tags: string[];
};

function ProjectCard({ title, meta, description, bullets, tags }: ProjectCardProps) {
  return (
    <article className="projectCardExact">
      <h4 className="projectTitleExact">{title}</h4>
      <p className="projectMetaExact">{meta}</p>

      <p className="projectDescExact">{description}</p>

      {bullets && bullets.length > 0 ? (
        <ul className="projectBulletsExact">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : null}

      <div className="projectTagsExact">
        {tags.map((t) => (
          <span key={t} className="tagExact">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function App() {
  const name = "Thomas Mossand";
  const subtitle = "Étudiant ingénieur à l’ESIEA en 4ème année, je suis à la recherche d'un stage technique de 4 mois à partir du mois d’avril 2026.";

  return (
    <div className="page">
      {/* Navbar */}
      <header className="navBar">
        <div className="navInner">
          <div className="brand">{name}</div>

          <nav className="nav">
            <a className="navLink" href="#apropos">
              Profil
            </a>
            <a className="navLink" href="#competences">
              Compétences
            </a>
            <a className="navLink" href="#projets">
              Projets
            </a>
            <a className="navLink" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="container">
       <section className="heroCard heroLayout">
  <div className="heroContent">
    <p className="kicker">Portfolio</p>
    <h1 className="heroTitle">{name}</h1>
    <p className="heroSubtitle">{subtitle}</p>
  </div>

  <a
    className="heroCvButton"
    href="/CV_Mossand_Thomas.pdf"
    target="_blank"
    rel="noreferrer"
  >
    <span className="heroCvIcon">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6 2h8l4 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 1.5V7h3.5L14 3.5ZM7.5 11h9M7.5 14h9M7.5 17h6"
          fill="currentColor"
        />
      </svg>
    </span>

    <span className="heroCvText">
      <span className="heroCvLabel">CV</span>
      <span className="heroCvValue">Télécharger mon CV</span>
    </span>
  </a>
</section>

        {/* À propos */}
        <section id="apropos" className="section">
          <h2 className="sectionTitle">Profil</h2>
          <div className="prose">
            <p>
              Passionné par la programmation et l’informatique, je possède de solides compétences en gestion de projets, en programmation et développement.

            </p>
          </div>
        </section>

        {/* Compétences */}
        <section id="competences" className="section">
          <h2 className="sectionTitle">Compétences</h2>

          <div className="gridSkills">
            <SkillCard
              title="Développement"
              chips={["Python", "C", "C#", "Java", "JavaScript", "TypeScript", "SQL"]}
            />

            <SkillCard title="Web" chips={["React", "HTML", "CSS", "Vite"]} />

            <SkillCard
              title="Outils & Méthodes"
              chips={["Git/GitHub/GitLab", "Jira", "Agile / Scrum", "VS Code", "Linux"]}
            />
          </div>
        </section>

        {/* Projets */}
        <section id="projets" className="section">
          <h2 className="sectionTitle">Projets</h2>
          <p className="muted">
            Une sélection de projets académiques et personnels. Les liens GitHub/Démo sont à ajouter quand disponibles.
          </p>

          <div className="gridProjects">
            <ProjectCard
              title="Lampadaire intelligent économique et écologique"
              meta="Projet scientifique & technique • ESIEA • Nov 2023 – Juin 2024"
              description="Développement d’un système d’éclairage intelligent visant à réduire la consommation énergétique grâce à des capteurs et un contrôle dynamique (monitoring + automatisation)."
              bullets={[
                "Intégration capteurs + automatisation",
                "Monitoring web",
                "Optimisation énergétique",
              ]}
              tags={["Python", "Raspberry Pi", "Capteurs", "API", "Web monitoring"]}
            />

            <ProjectCard
              title="Accessibilité aux soins en zone rurale"
              meta="Projet web à impact • Sept 2025 – Mar 2026 (en cours)"
              description="Conception d’un site facilitant la mise en relation entre mairies et médecins afin d’organiser des consultations ponctuelles en zones rurales."
              bullets={[
                "Conception fonctionnelle",
                "Mise en relation acteurs / planning",
                "Approche orientée besoins terrain",
              ]}
              tags={["Web", "JavaScript", "Conception", "Organisation"]}
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <h2 className="sectionTitle">Contact</h2>

          <div className="contactGridPro">
            <a className="contactCardPro" href="mailto:thomas.mossand@gmail.com">
              <div className="contactIconWrap">
                <svg className="contactIcon" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-11Zm2.2-.5 5.6 4.2a.8.8 0 0 0 1 0L18.4 6H6.2Zm12.8 2.2-5.2 3.9a2.8 2.8 0 0 1-3.6 0L5 8.2V17.5c0 .8.7 1.5 1.5 1.5h11c.8 0 1.5-.7 1.5-1.5V8.2Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div className="contactBody">
                <div className="contactLabel">Email</div>
                <div className="contactValue">thomas.mossand@gmail.com</div>
                <div className="contactHint">Clique pour envoyer un mail</div>
              </div>

              <div className="contactArrow" aria-hidden="true">
                ↗
              </div>
            </a>

            <a className="contactCardPro" href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              <div className="contactIconWrap">
                <svg className="contactIcon" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M6.94 6.5A2.44 2.44 0 1 1 2.06 6.5a2.44 2.44 0 0 1 4.88 0ZM2.5 21h4.88V9H2.5v12ZM9.5 9H14v1.64h.06c.63-1.16 2.17-2.38 4.46-2.38 4.77 0 5.65 3.14 5.65 7.22V21H19.3v-4.88c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21H10V9h-.5Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div className="contactBody">
                <div className="contactLabel">LinkedIn</div>
                <div className="contactValue">Ton profil LinkedIn</div>
                <div className="contactHint">Ouvrir le profil</div>
              </div>

              <div className="contactArrow" aria-hidden="true">
                ↗
              </div>
            </a>

            <a className="contactCardPro" href="https://github.com/WorkingFortars?tab=repositories" target="_blank" rel="noreferrer">
              <div className="contactIconWrap">
                <svg className="contactIcon" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 .8A11.4 11.4 0 0 0 8.4 23c.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.3-3.9-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 2.1 3.4 1.5.1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.4 11.4 0 0 0 12 .8Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div className="contactBody">
                <div className="contactLabel">GitHub</div>
                <div className="contactValue">Ton GitHub</div>
                <div className="contactHint">Voir tes projets</div>
              </div>

              <div className="contactArrow" aria-hidden="true">
                ↗
              </div>
            </a>
          </div>
        </section>

        <footer className="footer">
          <span className="muted small">© {new Date().getFullYear()} {name} — Portfolio</span>
        </footer>
      </main>
    </div>
  );
}
