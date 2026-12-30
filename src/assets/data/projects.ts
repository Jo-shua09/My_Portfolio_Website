import verdant from "@/assets/images/work/verdant.webp";
import areahustle from "@/assets/images/work/areahustle.webp";
import enforma from "@/assets/images/work/enforma.webp";
import vitalink from "@/assets/images/work/vitalink.webp";
import benodynamic from "@/assets/images/work/benodynamic.webp";
import judeiria from "@/assets/images/work/judeiria.webp";
import boukar from "@/assets/images/work/boukar.webp";
import maglo from "@/assets/images/work/maglo.webp";
import envoyroute from "@/assets/images/work/envoyroute.webp";
import solstice from "@/assets/images/work/solstice.webp";
import iblcda from "@/assets/images/work/iblcda.webp";
import estantien from "@/assets/images/work/estantien.webp";
import kicks from "@/assets/images/work/kickss.webp";
import edmoss from "@/assets/images/work/edmoss.webp";
import stream1 from "@/assets/images/work/streamview-1.webp";
import stream2 from "@/assets/images/work/streamview-2.webp";
import stream3 from "@/assets/images/work/streamview-3.webp";
import stream4 from "@/assets/images/work/streamview-4.webp";
import stream5 from "@/assets/images/work/streamview-5.webp";
import stream6 from "@/assets/images/work/streamview-6.webp";

export type Kind = "client" | "hackathon" | "personal";
export type Tone = "pink" | "blue" | "pale" | "sand";

export interface Project {
  slug: string;
  name: string;
  /** One line, shown wherever the project is listed. */
  line: string;
  /** Shown on the project's own page. */
  about: string[];
  kind: Kind;
  platform: "web" | "mobile";
  tone: Tone;
  /** Screenshot of a web project. */
  image?: string;
  /** Which part of the screenshot stays visible when it is cropped narrow. */
  focus?: string;
  /** Phone screens of a mobile project, best ones first. */
  screens?: string[];
  stack: string[];
  live?: string;
  code: string;
}

export const kindLabel: Record<Kind, string> = {
  client: "Client work",
  hackathon: "Hackathon",
  personal: "My own project",
};

export const projects: Project[] = [
  {
    slug: "verdant",
    name: "Verdant",
    line: "A job-application assistant that finds roles and tailors your resume to each one.",
    about: [
      "Verdant searches several job platforms, rewrites your resume for each role and compiles it to a PDF. One AI pass writes the resume and a second one criticises it before you see it.",
      "A browser worker fills in the application forms. When a site asks for a one-time code, it stops and passes the question to you. It also reads your inbox, with read-only access, to sort the replies.",
    ],
    kind: "personal",
    platform: "web",
    tone: "pink",
    image: verdant,
    focus: "0% 40%",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "MongoDB", "Playwright", "Google Gemini", "Google OAuth", "Render"],
    live: "https://verdant-agent.vercel.app",
    code: "https://github.com/Jo-shua09/auto-job-agent",
  },
  {
    slug: "areahustle",
    name: "AreaHustle",
    line: "A voice-first marketplace for local gigs. First place, YPIT Artificial Future Summit 2026.",
    about: [
      "Households and small businesses post a task by speaking. Workers nearby pick it up, and every finished job adds to a record they can show when they need credit.",
      "Voice comes first because long forms shut out many of the people the marketplace is for.",
    ],
    kind: "hackathon",
    platform: "web",
    tone: "blue",
    image: areahustle,
    focus: "50% 40%",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "MongoDB", "Google Gemini", "Aethex API"],
    live: "https://area-hustle.vercel.app/",
    code: "https://github.com/Jo-shua09/AreaHustle",
  },
  {
    slug: "enforma",
    name: "EnForma",
    line: "A fitness coach that scans meals, writes training plans and checks your form on camera.",
    about: [
      "Point the camera at a plate and EnForma estimates the macros. Point it at yourself and it grades the lift while you do it.",
      "It also writes a training plan and tracks habits, so the whole routine lives in one place.",
    ],
    kind: "personal",
    platform: "web",
    tone: "sand",
    image: enforma,
    focus: "0% 50%",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini Vision", "Vercel AI SDK", "Framer Motion"],
    live: "https://enforma-ai.vercel.app/",
    code: "https://github.com/Jo-shua09/enForma-AI",
  },
  {
    slug: "streamview",
    name: "StreamView",
    line: "A Flutter app for finding films, with plots, cast and ratings.",
    about: ["Search for a film and StreamView pulls its plot, cast, ratings and poster from the OMDb API. GetX handles the state and the routing."],
    kind: "personal",
    platform: "mobile",
    tone: "blue",
    screens: [stream4, stream5, stream6, stream2, stream3, stream1],
    stack: ["Flutter", "Dart", "GetX", "OMDb API"],
    code: "https://github.com/Jo-shua09/StreamView",
  },
  {
    slug: "vitalink",
    name: "Vitalink",
    line: "Live vitals for patients and doctors. First place, CodeFest 2025.",
    about: [
      "Vitalink connects patients with medical staff and shows vitals as they come in. Patients and doctors each get their own view.",
      "The built-in assistant answers in English, Pidgin and Hausa. I built it with a team, and it won CodeFest 2025.",
    ],
    kind: "hackathon",
    platform: "web",
    tone: "pink",
    image: vitalink,
    focus: "50% 30%",
    stack: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "React Query", "Recharts", "Google Gemini"],
    live: "https://vitalink-indol.vercel.app/",
    code: "https://github.com/CHIDI00/submissions/tree/main/team-32-Vitalink",
  },
  {
    slug: "kicks",
    name: "Kicks",
    line: "A sneaker shop, from product page to checkout.",
    about: ["An online shop for sneakers, designed for phones first. Redux keeps the cart in step from the product page through to checkout."],
    kind: "personal",
    platform: "web",
    tone: "sand",
    image: kicks,
    focus: "60% 50%",
    stack: ["React", "Redux", "Tailwind CSS", "Material UI", "Swiper"],
    live: "https://kickss.vercel.app",
    code: "https://github.com/Jo-shua09/kicks-e-commerce",
  },
  {
    slug: "beno-dynamic",
    name: "Beno Dynamic",
    line: "The website of an executive transport and security company.",
    about: ["A company site that explains the service and takes enquiries. The forms are checked with Zod before anything is sent."],
    kind: "client",
    platform: "web",
    tone: "pale",
    image: benodynamic,
    focus: "22% 50%",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Hook Form", "Zod"],
    live: "https://benoconcept.vercel.app/",
    code: "https://github.com/Jo-shua09/Beno-Dynamic-Concept",
  },
  {
    slug: "maglo",
    name: "Maglo",
    line: "A money dashboard for invoices, wallets and spending.",
    about: ["Maglo keeps invoices, wallets and transactions on one screen, with charts that show where the money goes. Appwrite handles accounts and data."],
    kind: "personal",
    platform: "web",
    tone: "pink",
    image: maglo,
    focus: "60% 20%",
    stack: ["React", "TypeScript", "Appwrite", "React Query", "Recharts", "Tailwind CSS", "Zod"],
    live: "https://magloboard.vercel.app/",
    code: "https://github.com/Jo-shua09/Maglo-Finance-Dashboard",
  },
  {
    slug: "jude-iria",
    name: "Jude Iria",
    line: "A personal site for a business consultant, with bookings built in.",
    about: ["A personal site that sets out the consultant's services and lets a visitor book a consultation or send a message."],
    kind: "client",
    platform: "web",
    tone: "blue",
    image: judeiria,
    focus: "20% 50%",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "EmailJS"],
    live: "https://judeiria.vercel.app",
    code: "https://github.com/Jo-shua09/Judeiria-Website",
  },
  {
    slug: "solstice-sanctuary",
    name: "Solstice Sanctuary",
    line: "A quiet website for a spa retreat, with treatments and booking.",
    about: ["A site for a wellness retreat. Visitors can browse the treatments, read about the approach and book an appointment."],
    kind: "personal",
    platform: "web",
    tone: "sand",
    image: solstice,
    focus: "50% 50%",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    live: "https://solstice-santuary.vercel.app",
    code: "https://github.com/Jo-shua09/solstice-santuary",
  },
  {
    slug: "nexa",
    name: "Nexa",
    line: "A shopping app in Flutter, with a live cart and order tracking.",
    about: [
      "Nexa covers the full shop on a phone: sign-in, catalogue, cart, checkout and order tracking. The cart stays in sync and works out VAT and shipping as it changes.",
    ],
    kind: "personal",
    platform: "mobile",
    tone: "pink",
    stack: ["Flutter", "Dart", "Riverpod", "Firebase Auth", "Cloud Firestore"],
    code: "https://github.com/Jo-shua09/Nexa-E-Commerce-App",
  },
  {
    slug: "envoyroute",
    name: "EnvoyRoute",
    line: "Parcel tracking and shipping quotes for a courier.",
    about: ["A courier site where customers track a parcel or ask for a quote. Tracking sits right at the top of the home page."],
    kind: "personal",
    platform: "web",
    tone: "pale",
    image: envoyroute,
    focus: "50% 50%",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Query", "Zod"],
    live: "https://envoyroute.vercel.app/",
    code: "https://github.com/Jo-shua09/EnvoyRoute-Global",
  },
  {
    slug: "street-registry",
    name: "Street Registry",
    line: "A register of streets and communities for a local council.",
    about: ["A council tool that keeps streets, properties and community areas in one register that staff can manage, print and export."],
    kind: "personal",
    platform: "web",
    tone: "blue",
    image: iblcda,
    focus: "0% 20%",
    stack: ["React", "Firebase", "Tailwind CSS", "Framer Motion", "React Hook Form"],
    live: "https://iblcda-cda-registry.vercel.app",
    code: "https://github.com/Jo-shua09/CDA-Street-Registry",
  },
  {
    slug: "estantien",
    name: "Estantien",
    line: "A property site for browsing and filtering high-end homes.",
    about: ["A property site with search filters and picture galleries. The listings are sample data."],
    kind: "personal",
    platform: "web",
    tone: "pink",
    image: estantien,
    focus: "85% 40%",
    stack: ["React", "Tailwind CSS", "Material UI", "Swiper"],
    live: "https://estantien.vercel.app",
    code: "https://github.com/Jo-shua09/real-estate",
  },
  {
    slug: "edmoss",
    name: "Edmoss",
    line: "A landing page for a business consultancy.",
    about: ["A single page that sets out what the consultancy does and invites visitors to get in touch."],
    kind: "client",
    platform: "web",
    tone: "sand",
    image: edmoss,
    focus: "15% 30%",
    stack: ["React", "Tailwind CSS"],
    live: "https://edmoss.vercel.app",
    code: "https://github.com/Jo-shua09/Edmoss_landingPage",
  },
  {
    slug: "boukartech",
    name: "BoukarTech",
    line: "A company website for a software agency.",
    about: ["A company site that presents the agency's services and takes enquiries through a contact form."],
    kind: "client",
    platform: "web",
    tone: "pale",
    image: boukar,
    focus: "15% 40%",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "EmailJS"],
    live: "https://boukartech.vercel.app",
    code: "https://github.com/Jo-shua09/BoukarTech-Website",
  },
];

export const bySlug = (slug?: string) => projects.find((project) => project.slug === slug);

/** Shown on the home page, in this order. */
export const featured = ["verdant", "areahustle", "enforma", "streamview", "vitalink"].map((slug) => bySlug(slug)!);
