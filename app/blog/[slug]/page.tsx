import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "../../../components/editorial";
import { posts } from "../posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function findPost(params: Props["params"]) {
  const { slug } = await params;
  const post = posts.find((article) => article.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description } = await findPost(params);
  return {
    title: `${title} | AFTERHOURS.`,
    description,
    openGraph: { title, description, type: "article", locale: "en_GB", siteName: "AFTERHOURS." },
  };
}

export default async function ArticlePage({ params }: Props) {
  const post = await findPost(params);

  return (
    <main id="blog-main" tabIndex={-1}>
      <article className="story" aria-labelledby="story-title">
        <header className="story-heading gutter">
          <p className="caption">Essay / {post.readingMinutes} min read</p>
          <h1 className="display" id="story-title">{post.title}</h1>
          <p className="body-copy">{post.description}</p>
        </header>
        <Photo className="story-cover" file={post.image.file} alt={post.image.alt} sizes="100vw" />
        <div className="story-layout gutter">
          <p className="story-byline caption">By AFTERHOURS.</p>
          <div className="story-prose">
            {post.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {post.sections.map(({ title, paragraphs }) => (
              <section key={title}>
                <h2>{title}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <div className="story-more">
              <Link className="text-link action-link" href="/blog">Back to the blog</Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
