const web = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "Figma"];
const mobile = ["Flutter", "Dart", "Firebase", "Riverpod", "FastAPI", "Supabase", "MongoDB"];

/** Two lines of tools that slide against each other, only while the page is being scrolled. */
const Strip = () => (
  <section className="strip" data-scrub aria-label="Tools I work with">
    <p className="strip-wide">
      <span>{web.join(", ")}</span>
    </p>
    <p className="strip-narrow">
      <span>{mobile.join(", ")}</span>
    </p>
  </section>
);

export default Strip;
