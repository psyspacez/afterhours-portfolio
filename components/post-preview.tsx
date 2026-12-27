import Link from "next/link";
import type { Post } from "../app/blog/posts";
import { Arrow, Photo } from "./editorial";

export function PostPreview({ post, heading: Heading = "h2" }: { post: Post; heading?: "h2" | "h3" }) {
  const titleId = `preview-${post.slug}`;

  return (
    <article className="post-preview">
      <Link className="post-preview-link" href={`/blog/${post.slug}`} aria-labelledby={titleId}>
        <Photo className="post-preview-photo" file={post.image.file} alt="" sizes="(max-width: 720px) 94vw, 53vw" />
        <div className="post-preview-copy">
          <p className="caption">Essay / {post.readingMinutes} min read</p>
          <Heading id={titleId}>{post.title}</Heading>
          <p className="body-copy">{post.description}</p>
          <span className="post-preview-action">Read the article <Arrow /></span>
        </div>
      </Link>
    </article>
  );
}
