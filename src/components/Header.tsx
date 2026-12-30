import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import mark from "@/assets/images/mark-indigo.png";
import SiteLink from "@/components/SiteLink";

export const pages = [
  { name: "Work", path: "/portfolio" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDialogElement>(null);
  const [away, setAway] = useState(false);
  const isCurrent = (path: string) => (pathname.startsWith(path) ? ("page" as const) : undefined);

  // Out of the way while reading down, back as soon as you scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setAway(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    menu.current?.close();
    setAway(false);
  }, [pathname]);

  return (
    <header className="header" data-away={away || undefined}>
      <SiteLink to="/" className="brand" aria-label="Joshua Onyeka, home">
        <img src={mark} alt="" width={164} height={130} />
        <span>Joshua Onyeka</span>
      </SiteLink>

      <nav className="nav" aria-label="Main">
        {pages.map((page) => (
          <SiteLink key={page.path} to={page.path} aria-current={isCurrent(page.path)}>
            {page.name}
          </SiteLink>
        ))}
      </nav>

      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        Menu
      </button>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button type="button" className="menu-button" onClick={() => menu.current?.close()}>
          Close
        </button>
        <nav aria-label="Main">
          {[{ name: "Home", path: "/" }, ...pages].map((page) => (
            <SiteLink
              key={page.path}
              to={page.path}
              aria-current={page.path === "/" ? (pathname === "/" ? ("page" as const) : undefined) : isCurrent(page.path)}
              onClick={() => menu.current?.close()}
            >
              {page.name}
            </SiteLink>
          ))}
        </nav>
      </dialog>
    </header>
  );
};

export default Header;
