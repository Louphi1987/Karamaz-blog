import Link from "next/link";
import { formatPostDate } from "../lib/posts";

export function PostMeta({ post }) {
  const date = formatPostDate(post.date);
  if (!post.category && !date) return null;

  return (
    <div className="story-meta">
      {post.category ? <span>{post.category}</span> : null}
      {date ? <time dateTime={date.iso}>{date.label}</time> : null}
    </div>
  );
}

export default function PostTeaser({ post, featured = false, heading: Heading = "h3" }) {
  const href = `/posts/${post.slug}`;
  const copy = (
    <div>
      <PostMeta post={post} />
      <Heading className="story-title"><Link href={href}>{post.title}</Link></Heading>
      {post.description ? <p>{post.description}</p> : null}
    </div>
  );
  const image = post.image ? (
    <Link href={href} className="image-link" tabIndex={-1} aria-hidden="true">
      <img src={post.image} alt="" loading={featured ? "eager" : "lazy"} />
    </Link>
  ) : null;

  return featured ? (
    <article className="feature">
      {copy}
      {image ? <figure>{image}</figure> : null}
    </article>
  ) : (
    <article className="brief">
      <div className={image ? "brief-main with-image" : "brief-main"}>
        {copy}
        {image}
      </div>
    </article>
  );
}
