import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "../../../lib/posts";
import AdBanner from "../../../components/AdBanner";
import ShareButtons from "../../../components/ShareButtons";
import { PostMeta } from "../../../components/PostTeaser";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blog.karamaz.eu";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Article introuvable"
    };
  }

  const imageUrl = post.image ? new URL(post.image, siteUrl).toString() : "";

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/posts/${post.slug}`
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: new URL(`/posts/${post.slug}`, siteUrl).toString(),
      images: imageUrl ? [{ url: imageUrl }] : []
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      images: imageUrl ? [imageUrl] : []
    }
  };
}

export default async function PostPage({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="article-view wrap">
      <div className="article-shell">
        <nav className="back-row" aria-label="Navigation dans les articles">
          <Link href="/articles" className="back"><span aria-hidden="true">‹</span> Tous les articles</Link>
        </nav>

        <header className="article-header">
          <PostMeta post={post} />
          <h1 className="page-title">{post.title}</h1>
          {post.description ? <p className="standfirst">{post.description}</p> : null}
        </header>

        {post.image ? (
          <figure className="article-photo">
            <img className="post-hero-image" src={post.image} alt={post.imageAlt || post.title} />
          </figure>
        ) : null}

        <div className="reading">
          <AdBanner slot="3333333333" label="Publicité en début d’article" />
          <div className="post-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          <ShareButtons title={post.title} url={new URL(`/posts/${post.slug}`, siteUrl).toString()} />
          <AdBanner slot="4444444444" label="Publicité en fin d’article" />
          <p className="post-back-bottom">
            <Link href="/articles" className="back"><span aria-hidden="true">‹</span> Tous les articles</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
