import SEO from "@/components/SEO";
import SiteLink from "@/components/SiteLink";
import Stretchy from "@/components/Stretchy";

const services = [
  { name: "Web apps", text: "Complete products in React, Next.js and TypeScript, or a front end on top of the back end you already have.", see: ["verdant", "Verdant"] },
  { name: "Mobile apps", text: "Android and iOS from one Flutter codebase, with Firebase for sign-in and live data.", see: ["streamview", "StreamView"] },
  { name: "Company websites", text: "Quick, clear sites that explain what you do and bring in enquiries. WordPress if your team needs to edit it.", see: ["beno-dynamic", "Beno Dynamic"] },
  { name: "AI and API features", text: "Gemini and other AI models, sign-in, and the outside services your product has to talk to.", see: ["enforma", "EnForma"] },
  { name: "Interface design", text: "Screens and prototypes in Figma before any code, plus the graphics that go with them." },
  { name: "Speed and search", text: "Finding out why a site is slow or missing from Google, then fixing it." },
];

const steps = [
  ["We talk", "You tell me what you need, who it is for and when you need it."],
  ["I design it", "You see screens and click through a prototype before I write code."],
  ["I build it", "You get a link early and watch it change, with regular check-ins."],
  ["We launch", "I test it, put it live and stay around to fix what real use turns up."],
];

const Services = () => (
  <>
    <SEO
      title="Services | Joshua Onyeka - Software Development"
      description="Web apps in React and Next.js, mobile apps in Flutter, company websites, AI and API features, interface design, and speed and search fixes."
      keywords={["services", "web development", "mobile development", "flutter developer", "ui design", "api integration", "freelance developer"]}
      url="https://joshwebfolio.vercel.app/services"
    />

    <div className="page-head">
      <h1 className="stretch-load">
        <Stretchy>Services</Stretchy>
      </h1>
      <p>What I can take on, for a team that is hiring or a business that needs something built.</p>
    </div>

    <ul className="services">
      {services.map((service) => (
        <li key={service.name} data-reveal>
          <h2>{service.name}</h2>
          <div>
            <p>{service.text}</p>
            {service.see && <SiteLink to={`/portfolio/${service.see[0]}`}>See {service.see[1]}</SiteLink>}
          </div>
        </li>
      ))}
    </ul>

    <section className="steps" data-band aria-labelledby="steps-title">
      <h2 id="steps-title" className="stretch-in">
        How it goes
      </h2>
      <ol>
        {steps.map(([name, text]) => (
          <li key={name} data-reveal>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  </>
);

export default Services;
