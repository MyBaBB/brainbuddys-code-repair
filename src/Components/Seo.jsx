import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_ORIGIN = "https://brainbuddys.com";

const Seo = ({ title, description, noindex = false }) => {
  const { pathname } = useLocation();

  const normalizedPath =
    pathname === "/"
      ? "/"
      : `/${pathname.replace(/^\/+|\/+$/g, "").toLowerCase()}`;

  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;

  useEffect(() => {
    // Page title
    if (title) {
      document.title = title;
    }

    // Meta description
    if (description) {
      let meta = document.querySelector('meta[name="description"]');

      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", description);
    }

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

    // Robots indexing
    let robots = document.querySelector('meta[name="robots"]');

    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }

    robots.setAttribute(
      "content",
      noindex ? "noindex, follow" : "index, follow"
    );
  }, [title, description, canonicalUrl, noindex]);

  return null;
};

export default Seo;