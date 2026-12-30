import { forwardRef, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Link, useNavigate, type LinkProps } from "react-router-dom";

interface SiteLinkProps extends LinkProps {
  /** CSS selector, inside the link, of the picture that should grow into the next page. */
  morph?: string;
}

/** A router link that moves between pages with a view transition where the browser has one. */
const SiteLink = forwardRef<HTMLAnchorElement, SiteLinkProps>(({ morph, onClick, to, ...rest }, ref) => {
  const navigate = useNavigate();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const wantsNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (event.defaultPrevented || wantsNewTab || calm || !document.startViewTransition) return;

    event.preventDefault();
    const picture = morph ? event.currentTarget.querySelector<HTMLElement>(morph) : null;
    if (picture) picture.style.viewTransitionName = "shot";
    document.startViewTransition(() => {
      if (picture) picture.style.viewTransitionName = "";
      flushSync(() => navigate(to));
    });
  };

  return <Link ref={ref} to={to} onClick={handleClick} {...rest} />;
});
SiteLink.displayName = "SiteLink";

export default SiteLink;
