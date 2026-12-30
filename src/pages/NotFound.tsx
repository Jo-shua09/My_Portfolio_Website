import SEO from "@/components/SEO";
import SiteLink from "@/components/SiteLink";

const NotFound = () => (
  <div className="page-head missing">
    <SEO title="Page Not Found | Joshua Onyeka" description="The page you are looking for does not exist." url="https://joshwebfolio.vercel.app/404" />
    <h1 className="stretch-load">Nothing here</h1>
    <p>That page doesn't exist, or it moved.</p>
    <SiteLink to="/portfolio" className="button">
      See my work
    </SiteLink>
  </div>
);

export default NotFound;
