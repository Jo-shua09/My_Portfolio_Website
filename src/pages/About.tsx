import SEO from "@/components/SEO";
import SiteLink from "@/components/SiteLink";
import Stretchy from "@/components/Stretchy";
import Blocks from "@/components/Blocks";

const tools = [
  ["On the web", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Vite, HTML and CSS"],
  ["On phones", "Flutter, Dart, Riverpod, GetX"],
  ["Behind the screen", "Python, FastAPI, Firebase, Supabase, MongoDB, Appwrite"],
  ["For design", "Figma, Adobe XD"],
  ["Day to day", "Git, GitHub, Postman, Playwright, Vercel, Render"],
];

const About = () => (
  <>
    <SEO
      title="About Joshua Onyeka | Software Engineer"
      description="Software engineer who builds web apps with React and Next.js and mobile apps with Flutter. Seven-time hackathon winner, open to remote work worldwide."
      keywords={["about", "software engineer", "joshua onyeka", "react developer", "flutter developer", "skills", "portfolio"]}
      url="https://joshwebfolio.vercel.app/about"
    />

    <div className="page-head">
      <h1 className="stretch-load">
        <Stretchy>I'm Joshua</Stretchy>
      </h1>
    </div>

    <div className="about">
      <p className="about-lead">I'm a software engineer. I build web apps with React and Next.js, and mobile apps with Flutter.</p>
      <div className="about-body">
        <p>
          A lot of what I know I learned at hackathons. My teams have won seven of them, which mostly means getting something working in a few
          days and being ready to explain every part of it.
        </p>
        <p>
          Outside of those I work on client sites and on products of my own. One of them is <SiteLink to="/portfolio/verdant">Verdant</SiteLink>,
          which finds jobs and tailors a resume to each one.
        </p>
        <p>I care about code the next person can read and screens nobody needs explained to them.</p>
        <p className="about-actions">
          <a className="button" href="/Joshua_Onyeka_Resume.pdf" download>
            Download my resume
          </a>
          <SiteLink to="/contact">Get in touch</SiteLink>
        </p>
      </div>
    </div>

    <Blocks />

    <section className="tools" data-band aria-labelledby="tools-title">
      <h2 id="tools-title" className="stretch-in">
        What I use
      </h2>
      <dl>
        {tools.map(([where, list]) => (
          <div key={where} data-reveal>
            <dt>{where}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
    </section>
  </>
);

export default About;
