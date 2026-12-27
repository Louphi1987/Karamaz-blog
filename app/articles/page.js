import { getAllPosts } from "../../lib/posts";
import PostTeaser from "../../components/PostTeaser";

export const metadata = {
  title: "Articles",
  description: "Tous les articles publiés sur le blog Karamaz.",
  alternates: { canonical: "/articles" }
};

export default function ArticlesPage() {
  const posts = getAllPosts();

  return (
    <section className="wrap archive" aria-labelledby="archive-title">
      <h1 className="page-title" id="archive-title">Articles</h1>
      {posts.length ? (
        <ol className="archive-list">
          {posts.map((post) => (
            <li key={post.slug}><PostTeaser post={post} heading="h2" /></li>
          ))}
        </ol>
      ) : <p>Aucun article pour le moment.</p>}
    </section>
  );
}
