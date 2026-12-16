import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { WhatsAppLink } from "../components/WhatsApp";

export default function NotFound() {
  return (
    <section className="section">
      <Seo title="Page not found" path="/404" description="This page could not be found." />
      <div className="container prose">
        <h1>We can't find that page</h1>
        <p>The link may be old or mistyped. Try one of these instead.</p>
        <div className="btn-row">
          <Link to="/" className="btn btn-navy">Go to home</Link>
          <Link to="/products" className="btn btn-navy">See products</Link>
          <WhatsAppLink>Chat on WhatsApp</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
