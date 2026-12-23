import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { WhatsAppLink } from "../components/WhatsApp";
import { SectionHeading } from "../components/Pieces";
import ProductCard from "../components/ProductCard";
import InstallationShowcase from "../components/InstallationShowcase";
import ServiceMarquee from "../components/ServiceMarquee";
import { products } from "../data/products";
import { projects } from "../data/projects";
import { testimonials } from "../data/testimonials";
import { publicAsset, siteConfig as s } from "../data/siteConfig";
import { messages } from "../lib/whatsapp";

const solutions = [
  {
    number: "01",
    title: "Lithium Batteries",
    text: "Explore energy storage options for your solar power needs.",
    to: "/products/lithium-batteries",
  },
  {
    number: "02",
    title: "Solar Inverters",
    text: "Find inverter options for homes, businesses and organisations.",
    to: "/products/inverters",
  },
  {
    number: "03",
    title: "Solar Charge Controllers",
    text: "Ask about controllers for solar battery charging.",
    to: "/products/solar-charge-controllers",
  },
  {
    number: "04",
    title: "Installation Services",
    text: "Discuss your property, power needs and installation enquiry.",
    to: "/solar-installation",
  },
];

const process = [
  {
    title: "Make an Enquiry",
    text: "Start a conversation about the product or service you need.",
    images: [
      "/images/process/enquiry-01.jpg",
      "/images/process/enquiry-02.jpg",
      "/images/process/enquiry-03.jpg",
      "/images/process/enquiry-04.jpg",
      "/images/process/enquiry-05.jpg",
    ],
  },
  {
    title: "Discuss Your Energy Requirements",
    text: "Share details about your property and power requirements.",
    images: [
      "/images/process/requirements-01.jpg",
      "/images/process/requirements-02.jpg",
      "/images/process/requirements-03.jpg",
      "/images/process/requirements-04.jpg",
      "/images/process/requirements-05.jpg",
    ],
  },
  {
    title: "Receive Recommendations or a Quotation",
    text: "Review suitable options and the information available for your enquiry.",
    images: [
      "/images/process/quotation-01.jpg",
      "/images/process/quotation-02.jpg",
      "/images/process/quotation-03.jpg",
      "/images/process/quotation-04.jpg",
      "/images/process/quotation-05.jpg",
    ],
  },
  {
    title: "Proceed with Purchase or Installation",
    text: "Choose how you would like to continue with your enquiry.",
    images: [
      "/images/process/installation-01.jpg",
      "/images/process/installation-02.jpg",
      "/images/process/installation-03.jpg",
      "/images/process/installation-04.jpg",
      "/images/process/installation-05.jpg",
    ],
  },
].map((step) => ({
  ...step,
  images: step.images.map(publicAsset),
}));

const applianceCircuits = [
  { id: "air-conditioning", title: "Air conditioning", detail: "Higher-demand appliance", demoLoadKw: 1.25 },
  { id: "water-heater", title: "Water heater & booster", detail: "Adjustable appliance", demoLoadKw: 1.4 },
  { id: "essential-circuits", title: "Fans, lighting & internet", detail: "Everyday essentials", demoLoadKw: 0.77 },
];

const demoSolarYieldKw = 3.85;
const demoBatteryPercent = 94;
const demoAvailableBatteryKwh = 14.8;

const reasons = [
  {
    title: "Competitive Pricing",
    text: "Ask for current prices on products and installation enquiries.",
  },
  {
    title: "Two-Year Warranty*",
    text: "Warranty terms and product coverage are subject to confirmation.",
  },
  {
    title: "After-Sales Support",
    text: "Get in touch with questions after your purchase or installation.",
  },
  {
    title: "Nationwide Service Enquiries",
    text: "Enquiries are welcome from customers in all 36 states in Nigeria.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 12h14m-5.5-5.5 5.5 5.5-5.5 5.5" />
    </svg>
  );
}

export default function Home() {
  const productRailRef = useRef(null);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [hoveredProcessStep, setHoveredProcessStep] = useState(null);
  const [focusedProcessStep, setFocusedProcessStep] = useState(null);
  const [pinnedProcessStep, setPinnedProcessStep] = useState(null);
  const [selectedCircuits, setSelectedCircuits] = useState(["air-conditioning", "essential-circuits"]);
  const marqueeProcessStep = hoveredProcessStep ?? focusedProcessStep ?? pinnedProcessStep;
  const selectedCircuitCount = selectedCircuits.length;
  const demoHomeLoadKw = applianceCircuits
    .filter((circuit) => selectedCircuits.includes(circuit.id))
    .reduce((total, circuit) => total + circuit.demoLoadKw, 0);
  const demoAutonomyMinutes = demoHomeLoadKw > 0
    ? Math.round((demoAvailableBatteryKwh / demoHomeLoadKw) * 6) * 10
    : null;
  const demoAutonomyText = demoAutonomyMinutes === null
    ? "Select an appliance"
    : `~${Math.floor(demoAutonomyMinutes / 60)}h ${String(demoAutonomyMinutes % 60).padStart(2, "0")}m backup left`;

  function scrollFeaturedProducts(direction) {
    const rail = productRailRef.current;
    const firstCard = rail?.querySelector(".product-card");
    if (!rail || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 0;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    rail.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior });
  }

  function toggleCircuit(circuitId) {
    setSelectedCircuits((current) => (
      current.includes(circuitId)
        ? current.filter((selectedId) => selectedId !== circuitId)
        : [...current, circuitId]
    ));
  }

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealTargets = [...document.querySelectorAll("[data-scroll-reveal]")];
    let revealObserver;
    let processObserver;
    let revealPassedTargets;

    if (!reduceMotion && "IntersectionObserver" in window) {
      revealTargets.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.88) {
          element.dataset.scrollReveal = "visible";
        } else {
          element.dataset.scrollReveal = "pending";
        }
      });

      root.classList.add("js");
      root.dataset.scrollMotionReady = "true";
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) return;
          entry.target.dataset.scrollReveal = "visible";
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

      revealTargets
        .filter((element) => element.dataset.scrollReveal === "pending")
        .forEach((element) => revealObserver.observe(element));

      revealPassedTargets = () => {
        revealTargets.forEach((element) => {
          if (element.dataset.scrollReveal !== "pending" || element.getBoundingClientRect().bottom > 0) return;
          element.dataset.scrollReveal = "visible";
          revealObserver.unobserve(element);
        });
      };
      window.addEventListener("scroll", revealPassedTargets, { passive: true });
    }

    const processSteps = [...document.querySelectorAll("[data-process-step]")];
    if ("IntersectionObserver" in window && processSteps.length > 0) {
      processObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        const viewportCenter = window.innerHeight / 2;
        const currentStep = processSteps
          .map((step) => ({ step, rect: step.getBoundingClientRect() }))
          .filter(({ rect }) => rect.bottom > 0 && rect.top < window.innerHeight)
          .sort((a, b) => (
            Math.abs(a.rect.top + a.rect.height / 2 - viewportCenter) -
            Math.abs(b.rect.top + b.rect.height / 2 - viewportCenter)
          ))[0];

        if (currentStep) {
          setActiveProcessStep(Number(currentStep.step.dataset.processStep));
        }
      }, { threshold: [0, 0.2, 0.5] });

      processSteps.forEach((step) => processObserver.observe(step));
    }

    return () => {
      revealObserver?.disconnect();
      processObserver?.disconnect();
      if (revealPassedTargets) window.removeEventListener("scroll", revealPassedTargets);
      delete root.dataset.scrollMotionReady;
      root.classList.remove("js");
      revealTargets.forEach((element) => {
        element.dataset.scrollReveal = "ready";
      });
    };
  }, []);

  return (
    <>
      <Seo
        title="Solar Products & Installation in Nigeria"
        path="/"
        description="Explore solar power for fans, refrigeration, lighting and everyday essentials, with products and installation options for Nigerian homes."
      />

      <section className="home-hero" aria-labelledby="home-title">
        <img
          className="home-hero-image"
          src={publicAsset("/images/solar-hero.jpg")}
          alt="Rows of solar panels beneath a bright sky."
          fetchpriority="high"
        />
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="home-hero-lightning" aria-hidden="true">
          <svg viewBox="0 0 360 720" preserveAspectRatio="none" focusable="false">
            <path
              className="home-hero-bolt"
              d="M260 0 170 170 218 155 150 300 204 275 116 474 240 360 196 379 141 590"
            />
            <path className="home-hero-branch" d="M170 170 112 210m92 65 84-60m-142 199-78 46" />
          </svg>
        </div>
        <div className="container home-hero-content">
          <div className="home-hero-copy">
            <p className="home-kicker">{s.tagline}</p>
            <h1 id="home-title">Power a More Comfortable Home.</h1>
            <p className="home-hero-lead">
              Solar solutions for fans, refrigeration and home essentials, designed for Nigeria’s heat.
            </p>
            <div className="home-hero-actions">
              <Link to="/products" className="btn btn-gold">Explore Our Products</Link>
              <WhatsAppLink className="btn btn-outline" event="whatsapp_header_click">Chat on WhatsApp</WhatsAppLink>
            </div>
          </div>
        </div>
        <a className="home-scroll-link" href="#introduction">
          <span>Discover Abeeb Power</span>
          <span className="home-scroll-line" aria-hidden="true" />
        </a>
      </section>

      <section className="home-quote-cta section section-soft" aria-labelledby="home-quote-title" data-scroll-reveal="ready">
        <div className="container home-quote-cta-inner">
          <h2 id="home-quote-title">Get a free solar quote.</h2>
          <p>Tell us what you want to power. We’ll help you explore suitable products and installation options.</p>
          <WhatsAppLink className="home-quote-button" message={messages.general} event="whatsapp_home_quote_click">
            <span>Request a free quote</span>
            <span className="home-quote-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M5 19 19 5M7 5h12v12" /></svg>
            </span>
          </WhatsAppLink>
        </div>
      </section>

      <section className="home-intro section section-soft" id="introduction">
        <div className="container home-who-layout" data-scroll-reveal="ready">
          <figure className="home-who-image">
            <img
              src={publicAsset("/images/process/installation-02.jpg")}
              alt="A solar installer fitting a rooftop solar panel."
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="home-who-copy">
            <h2>Who We Are</h2>
            <div className="home-who-copy-detail">
              <p className="home-who-lead">Helping Nigerian homes power more of the everyday.</p>
              <p>
                Abeeb Power Technology supplies solar products and installation options for homes,
                businesses and organisations across Nigeria.
              </p>
              <Link to="/about" className="text-link">Get to know us <ArrowIcon /></Link>
            </div>
          </div>
          <ul className="home-who-cards" aria-label="What Abeeb Power offers">
            <li className="home-who-card">
              <strong>Solar products</strong>
              <span>Batteries, inverters and charge controllers.</span>
            </li>
            <li className="home-who-card">
              <strong>Installation options</strong>
              <span>For homes, businesses and organisations.</span>
            </li>
            <li className="home-who-card">
              <strong>After-sales support</strong>
              <span>Guidance beyond your product enquiry.</span>
            </li>
          </ul>
          <div className="home-audience" aria-label="Customers we serve">
            <span>For the places that matter</span>
            <ul>
              <li>Homes</li>
              <li>Businesses</li>
              <li>Organisations</li>
              <li>Institutions</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="home-solutions section section-soft">
        <div className="container">
          <div className="home-section-top" data-scroll-reveal="ready">
            <SectionHeading
              title="Energy solutions for everyday life."
              intro="Explore solar products and installation services in one place."
            />
            <span className="home-section-index">Solutions / 01 to 04</span>
          </div>
          <div className="home-solution-list">
            {solutions.map((solution) => (
              <Link className="home-solution-row" to={solution.to} key={solution.number} data-scroll-reveal="ready">
                <span className="home-solution-number">{solution.number}</span>
                <span className="home-solution-copy">
                  <strong>{solution.title}</strong>
                  <span>{solution.text}</span>
                </span>
                <span className="home-solution-arrow"><ArrowIcon /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceMarquee />

      <section className="home-process section dark">
        <div className="container">
          <div className="home-process-heading" data-scroll-reveal="ready">
            <h2>How It Works.</h2>
            <p>Tell us what you need to power and we’ll help you explore suitable solar products or installation options.</p>
            <Link to="/solar-installation" className="text-link text-link-light">
              Explore installation <ArrowIcon />
            </Link>
          </div>
          <div className="home-process-story" onPointerLeave={() => setHoveredProcessStep(null)}>
            <ol className="home-process-list">
              {process.map((step, index) => (
                <li
                  key={step.title}
                  data-process-step={index}
                  data-scroll-reveal="ready"
                  data-active={activeProcessStep === index}
                  aria-current={activeProcessStep === index ? "step" : undefined}
                  style={{ "--scroll-reveal-delay": `${index * 70}ms` }}
                >
                  <button
                    className="home-process-step"
                    type="button"
                    aria-expanded={marqueeProcessStep === index}
                    aria-controls={`home-process-marquee-${index}`}
                    onPointerEnter={() => setHoveredProcessStep(index)}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) setFocusedProcessStep(index);
                    }}
                    onBlur={() => setFocusedProcessStep(null)}
                    onClick={() => {
                      if (window.matchMedia("(hover: none)").matches) {
                        setPinnedProcessStep((current) => (current === index ? null : index));
                      }
                    }}
                  >
                    <span className="home-process-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="home-process-step-copy">
                      <strong>{step.title}</strong>
                      <span>{step.text}</span>
                    </span>
                    <span className="home-process-step-action" aria-hidden="true"><ArrowIcon /></span>
                  </button>
                  <div
                    className="home-process-marquee"
                    id={`home-process-marquee-${index}`}
                    data-visible={marqueeProcessStep === index}
                    aria-hidden={marqueeProcessStep !== index}
                  >
                    {marqueeProcessStep === index && (
                      <div className="home-process-marquee-track">
                        {[0, 1].map((copy) => (
                          <div className="home-process-marquee-group" key={copy}>
                            {step.images.map((image, imageIndex) => (
                              <img
                                className="home-process-marquee-image"
                                src={image}
                                alt=""
                                loading="eager"
                                decoding="async"
                                key={`${image}-${imageIndex}-${copy}`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="home-load-section section" aria-labelledby="home-load-title">
        <div className="container">
          <div className="home-load-panel" data-scroll-reveal="ready">
            <div className="home-load-copy">
              <h2 id="home-load-title">See how a solar system could power your home.</h2>
              <p>
                Toggle the sample circuits to see how home load and estimated backup change.
                Actual system performance depends on your appliances and setup.
              </p>
              <div className="home-load-benefits">
                <article>
                  <h3>Prioritise essentials</h3>
                  <p>Start with lighting, fans and the circuits your household relies on.</p>
                </article>
                <article>
                  <h3>Plan for heavier loads</h3>
                  <p>Include air conditioning or water heating, then confirm actual appliance ratings.</p>
                </article>
              </div>
              <WhatsAppLink className="btn btn-gold" event="whatsapp_header_click">
                Discuss your power needs
              </WhatsAppLink>
            </div>

            <div className="home-load-device" role="region" aria-label="Interactive sample appliance selection">
              <div className="home-load-device-header">
                <strong>Abeeb Power <span>Home preview</span></strong>
                <span className="home-load-status">Demo readings</span>
              </div>

              <div className="home-load-summary">
                <div className="home-load-metrics">
                  <div className="home-load-metric">
                    <span>Solar yield</span>
                    <strong>{demoSolarYieldKw.toFixed(2)} <small>kW</small></strong>
                  </div>
                  <div className="home-load-metric home-load-metric-battery">
                    <span>Battery</span>
                    <strong>{demoBatteryPercent}%</strong>
                  </div>
                  <div className="home-load-metric">
                    <span>Home load</span>
                    <strong aria-live="polite">{demoHomeLoadKw.toFixed(2)} <small>kW</small></strong>
                  </div>
                </div>
                <div className="home-load-flow" role="group" aria-label="Illustrative, bidirectional power flow between solar, battery and home">
                  <span className="home-load-flow-node">Solar</span>
                  <span className="home-load-flow-node">Battery</span>
                  <span className="home-load-flow-node">Home</span>
                </div>
                <div className="home-load-autonomy">
                  <span>Estimated autonomy</span>
                  <strong aria-live="polite">{demoAutonomyText}</strong>
                </div>
              </div>

              <div className="home-load-controls">
                <div className="home-load-controls-heading">
                  <h3 id="home-load-controls-title">Smart circuit control</h3>
                  <span role="status" aria-live="polite">
                    {selectedCircuitCount} of {applianceCircuits.length} selected
                  </span>
                </div>
                <div className="home-load-circuits" role="group" aria-labelledby="home-load-controls-title">
                  {applianceCircuits.map((circuit) => {
                    const isSelected = selectedCircuits.includes(circuit.id);
                    return (
                      <button
                        className="home-load-circuit"
                        type="button"
                        aria-pressed={isSelected}
                        data-selected={isSelected}
                        key={circuit.id}
                        onClick={() => toggleCircuit(circuit.id)}
                      >
                        <span className="home-load-circuit-copy">
                          <strong>{circuit.title}</strong>
                          <span>{circuit.detail}</span>
                        </span>
                        <span className="home-load-toggle" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="home-load-disclaimer">
                Demo readings use illustrative appliance-load and battery-capacity assumptions. They
                are not live Abeeb Power data or a system quote; actual performance depends on
                equipment, location, appliance ratings and usage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-featured section dark">
        <div className="container">
          <div className="home-section-top" data-scroll-reveal="ready">
            <SectionHeading
              title="Solar essentials, ready to explore."
              intro="Shop batteries, hybrid solar systems and charge controllers. Ask us for current prices."
            />
            <div className="home-product-actions">
              <Link to="/products" className="text-link text-link-light">Shop all products <ArrowIcon /></Link>
              <div className="home-product-controls" aria-label="Featured product controls">
                <button type="button" aria-label="Scroll products left" onClick={() => scrollFeaturedProducts(-1)}>
                  <ArrowIcon />
                </button>
                <button type="button" aria-label="Scroll products right" onClick={() => scrollFeaturedProducts(1)}>
                  <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
          <div className="home-product-grid" data-scroll-reveal="ready" ref={productRailRef} tabIndex={0} aria-label="Featured solar products">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.slug} product={product} featured />
            ))}
          </div>
        </div>
      </section>

      <section className="home-projects section dark">
        <div className="container home-project-layout">
          <div className="home-project-copy" data-scroll-reveal="ready">
            <h2>Installation project showcase.</h2>
            <p>
              A closer look at completed solar installations by Abeeb Power Technology, from rooftop
              panels to battery storage.
            </p>
            <Link to="/projects" className="btn btn-outline">Visit the projects gallery</Link>
          </div>
          <div className="home-project-frame" data-scroll-reveal="ready">
            <InstallationShowcase items={projects} />
          </div>
        </div>
      </section>

      <section className="home-why section section-soft">
        <div className="container">
          <div className="home-section-top" data-scroll-reveal="ready">
            <SectionHeading title="Why Choose Abeeb Power?" />
            <p className="home-why-intro">
              Practical solar products and installation support, with clear information at every step.
            </p>
          </div>
          <dl className="home-reasons">
            {reasons.map((reason, index) => (
              <div className="home-reason" key={reason.title} data-scroll-reveal="ready">
                <span className="home-reason-index">{String(index + 1).padStart(2, "0")}</span>
                <dt>{reason.title}</dt>
                <dd>{reason.text}</dd>
              </div>
            ))}
          </dl>
          <p className="home-warranty-note">*Warranty coverage and terms must be confirmed for each product.</p>
        </div>
      </section>

      <section className="home-testimonials section" aria-labelledby="home-testimonials-title">
        <div className="container home-testimonial-layout">
          <div className="home-testimonial-heading" data-scroll-reveal="ready">
            <p className="home-testimonial-kicker">Experiences with Abeeb Power</p>
            <h2 id="home-testimonials-title">Power that earns people’s trust.</h2>
            <p>Hear how our products, installation and support have made a difference.</p>
          </div>
          {testimonials.length > 0 ? (
            <div className="home-testimonial-list" data-scroll-reveal="ready">
              {testimonials.map((testimonial, index) => (
                <article className="home-testimonial" key={testimonial.id}>
                  <span className="home-testimonial-rating" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {Array.from({ length: testimonial.rating }, (_, starIndex) => (
                      <svg key={starIndex} viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9z" />
                      </svg>
                    ))}
                  </span>
                  <span className="home-testimonial-category">
                    {String(index + 1).padStart(2, "0")} · {testimonial.category}
                  </span>
                  <h3>{testimonial.title}</h3>
                  <blockquote>
                    <p>“{testimonial.quote}”</p>
                  </blockquote>
                  <footer>{testimonial.role}</footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="home-testimonial-empty" data-scroll-reveal="ready">
              <span className="home-quote-mark" aria-hidden="true">“</span>
              <p>Genuine customer stories will appear here when approved for publication.</p>
            </div>
          )}
        </div>
      </section>

    </>
  );
}
