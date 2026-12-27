import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "posts");
const dateFormatter = new Intl.DateTimeFormat("fr-BE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC"
});

function dateTimestamp(value) {
  if (!value) return null;
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : null;
}

export function formatPostDate(value) {
  const timestamp = dateTimestamp(value);
  if (timestamp === null) return null;

  const date = new Date(timestamp);
  const label = dateFormatter.format(date).replace(/^1 /, "1er ");
  return { iso: date.toISOString().slice(0, 10), label };
}

function readPost(fileName) {
  const slug = fileName.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(postsDirectory, fileName), "utf8"));

  return {
    post: {
      slug,
      title: data.title || slug,
      category: data.category || "",
      description: data.description || "",
      date: data.date || "",
      image: data.image || "",
      imageAlt: data.imageAlt || ""
    },
    content
  };
}

export function getAllPosts() {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs.readdirSync(postsDirectory)
    .filter((name) => name.endsWith(".md"))
    .map((name) => readPost(name).post)
    .sort((a, b) => {
      const aDate = dateTimestamp(a.date) ?? -Infinity;
      const bDate = dateTimestamp(b.date) ?? -Infinity;
      return (bDate - aDate) || a.slug.localeCompare(b.slug);
    });
}

export async function getPostBySlug(slug) {
  const fileName = `${slug}.md`;
  if (path.basename(fileName) !== fileName || !fs.existsSync(path.join(postsDirectory, fileName))) return null;

  const { post, content } = readPost(fileName);
  const heading = content.match(/^\s*# ([^\r\n]+)(?:\r?\n|$)/);
  const body = heading?.[1].trim().toLocaleLowerCase("fr") === post.title.toLocaleLowerCase("fr")
    ? content.slice(heading[0].length)
    : content;
  const processedContent = await remark().use(html).process(body);

  return { ...post, contentHtml: processedContent.toString() };
}
