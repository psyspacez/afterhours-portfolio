import type { Metadata } from "next";
import { PostPreview } from "../../components/post-preview";
import { posts } from "./posts";

const title = "Blog | AFTERHOURS.";
const description = "Stories and essays on building companies and the conversations around them.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB", siteName: "AFTERHOURS." },
};

export default function Blog() {
  return (
    <main className="journal-index gutter" id="blog-main" tabIndex={-1}>
      <header className="journal-index-heading">
        <h1 className="display">Blog</h1>
        <p className="body-copy">{description}</p>
      </header>
      <div className="journal-list">
        {posts.map((post) => <PostPreview key={post.slug} post={post} />)}
      </div>
    </main>
  );
}
