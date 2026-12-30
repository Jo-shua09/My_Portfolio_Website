import { useEffect, useState } from "react";
import SEO from "@/components/SEO";
import Stretchy from "@/components/Stretchy";

const MEDIUM = "https://medium.com/@jo-shua09";

interface Post {
  title: string;
  link: string;
  pubDate: string;
  description: string;
}

/** Medium sends HTML. Keep the words only. */
const toText = (html: string) => {
  const text = new DOMParser().parseFromString(html, "text/html").body.textContent?.replace(/\s+/g, " ").trim() ?? "";
  return text.length > 180 ? `${text.slice(0, text.lastIndexOf(" ", 180))}…` : text;
};

const Blog = () => {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@jo-shua09");
        const data = await response.json();
        if (data.status !== "ok") throw new Error(data.message);
        setPosts(data.items.map((item: Post) => ({ ...item, description: toText(item.description) })));
      } catch (error) {
        console.error("Medium feed:", error);
        setFailed(true);
      }
    };
    load();
  }, []);

  return (
    <>
      <SEO
        title="Blog | Joshua Onyeka - Software Engineer"
        description="Read the latest insights and thoughts on software development and technology from Joshua Onyeka."
        keywords={["blog", "software development blog", "react", "flutter", "programming articles"]}
        url="https://joshwebfolio.vercel.app/blog"
      />

      <div className="page-head">
        <h1 className="stretch-load">
          <Stretchy>Writing</Stretchy>
        </h1>
        <p>
          I write on Medium. The latest posts show up here, and <a href={MEDIUM}>all of them are there</a>.
        </p>
      </div>

      <div className="posts" aria-live="polite">
        {failed && (
          <p>
            Medium isn't answering right now. You can <a href={MEDIUM}>read the posts there</a>.
          </p>
        )}
        {!failed && !posts && <p className="opening">Getting the latest posts</p>}
        {posts?.length === 0 && <p>Nothing here yet.</p>}
        {posts?.map((post) => (
          <article key={post.link} data-reveal>
            <time dateTime={post.pubDate.slice(0, 10)}>
              {new Date(post.pubDate.replace(" ", "T")).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </time>
            <h2>
              <a href={post.link}>{post.title}</a>
            </h2>
            <p>{post.description}</p>
          </article>
        ))}
      </div>
    </>
  );
};

export default Blog;
