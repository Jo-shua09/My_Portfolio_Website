import { useLocation } from "react-router-dom";
import SiteLink from "@/components/SiteLink";
import Stretchy from "@/components/Stretchy";
import { pages } from "@/components/Header";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, X_URL } from "@/lib/social";

const Footer = () => {
  const { pathname } = useLocation();

  return (
    <footer className="footer" data-band>
      {!pathname.startsWith("/contact") && (
        <div className="footer-ask">
          <h2 className="stretch-in">
            <Stretchy>Need it built?</Stretchy>
          </h2>
          <p>I'm open to remote roles and freelance projects, anywhere in the world.</p>
          <a className="footer-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
      )}
      <div className="footer-links">
        <nav aria-label="Footer">
          {pages.map((page) => (
            <SiteLink key={page.path} to={page.path}>
              {page.name}
            </SiteLink>
          ))}
        </nav>
        <ul aria-label="Elsewhere">
          <li>
            <a href={GITHUB_URL}>GitHub</a>
          </li>
          <li>
            <a href={LINKEDIN_URL}>LinkedIn</a>
          </li>
          <li>
            <a href={X_URL}>X</a>
          </li>
          <li>
            <a href={INSTAGRAM_URL}>Instagram</a>
          </li>
        </ul>
        <p>© {new Date().getFullYear()} Joshua Onyeka</p>
      </div>
    </footer>
  );
};

export default Footer;
