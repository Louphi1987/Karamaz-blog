import Link from "next/link";

export const metadata = {
  title: "À propos",
  description: "Ligne éditoriale de Karamaz et accompagnement des auteurs indépendants.",
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
  return (
    <section className="about-view wrap">
      <div className="article-shell">
        <nav className="back-row" aria-label="Navigation depuis la présentation">
          <Link href="/" className="back"><span aria-hidden="true">‹</span> Retour à l’accueil</Link>
        </nav>
        <div className="reading">
          <h1 className="page-title">À propos</h1>
          <p>
            La vocation de Karamaz est d’informer sur la littérature en général, avec des sélections d’articles utiles,
            inspirés et accessibles, tout en accompagnant les auteurs indépendants dans le développement de leurs projets.
          </p>
          <p>
            Nous mettons aussi à disposition une plateforme dédiée pour aider les auteurs indépendants à recevoir des
            retours de la communauté, gagner en visibilité et offrir aux lecteurs l’opportunité de développer leurs
            compétences, jusqu’à devenir contributeur éditorial.
          </p>
          <a href="https://www.karamaz.eu/" className="text-link">Découvrir la plateforme</a>
        </div>
      </div>
    </section>
  );
}
