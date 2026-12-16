import { Link } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";

export default function Logo({ light = true }) {
  return (
    <Link to="/" className="logo" aria-label={`${siteConfig.name} home`}>
      {siteConfig.logoSrc ? (
        <>
          <img src={siteConfig.logoSrc} alt="" width="48" height="48" />
          <span className={`wordmark ${light ? "" : "wordmark-dark"}`}>
            <strong>Abeeb</strong> Power Technology
          </span>
        </>
      ) : (
        <span className={`wordmark ${light ? "" : "wordmark-dark"}`}>
          <strong>Abeeb</strong> Power Technology
        </span>
      )}
    </Link>
  );
}
