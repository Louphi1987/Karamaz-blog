import Link from "next/link";
import { getAllPosts } from "../lib/posts";
import AdBanner from "../components/AdBanner";
import PostTeaser from "../components/PostTeaser";

export const metadata = {
  title: "Accueil",
  description: "Classements, critiques et conseils pour les auteurs indépendants.",
  alternates: { canonical: "/" }
};

export default function HomePage() {
  const [lead, ...otherPosts] = getAllPosts();
  const briefs = otherPosts.slice(0, 2);

  return (
    <div className="wrap">
      <section className="intro" aria-labelledby="intro-title">
        <h1 id="intro-title">Un salon littéraire premium pour lecteurs exigeants et auteurs indépendants</h1>
        <p>
          Analyses de grandes œuvres, sélections marquantes et outils concrets pour structurer,
          publier et faire rayonner tes projets d’écriture.
        </p>
      </section>

      <AdBanner slot="1111111111" label="Publicité en haut de page" />

      <section id="articles" className="news" aria-labelledby="news-title">
        <h2 className="section-heading" id="news-title">Derniers articles</h2>
        {lead ? (
          <div className={briefs.length ? "front-page with-briefs" : "front-page"}>
            <PostTeaser post={lead} featured />
            {briefs.length ? (
              <div className="briefs">
                {briefs.map((post) => <PostTeaser key={post.slug} post={post} />)}
              </div>
            ) : null}
          </div>
        ) : <p>Aucun article pour le moment.</p>}
        {otherPosts.length > briefs.length ? (
          <Link className="text-link archive-link" href="/articles">Tous les articles</Link>
        ) : null}
      </section>

      <AdBanner slot="2222222222" label="Publicité en bas de page" />
    </div>
  );
}
