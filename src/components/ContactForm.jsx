import { useState } from "react";
import { waLink, messages, clean, track } from "../lib/whatsapp";

const types = ["Product enquiry", "Installation request", "Partnership", "Other"];
const empty = { name: "", phone: "", email: "", type: types[0], interest: "", location: "", message: "" };

export default function ContactForm() {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const validate = (v) => {
    const e = {};
    if (v.name.length < 2) e.name = "Enter your full name.";
    if (!/^\+?[0-9\s-]{10,16}$/.test(v.phone)) e.phone = "Enter a valid phone number, for example 08012345678.";
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address or leave it blank.";
    if (v.location.length < 2) e.location = "Enter your state and city.";
    if (v.message.length < 5) e.message = "Tell us briefly what you need.";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const v = Object.fromEntries(Object.entries(f).map(([k, val]) => [k, clean(val, k === "message" ? 800 : 120)]));
    const e = validate(v);
    setErrors(e);
    if (Object.keys(e).length) { setSent(false); return; }
    track("contact_form_whatsapp_submit");
    window.open(waLink(messages.contact(v)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={k}>{label}</label>
      <input id={k} value={f[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} {...props} />
      {errors[k] && <p className="error" id={`${k}-err`}>{errors[k]}</p>}
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field("name", "Full name", { autoComplete: "name", required: true })}
      {field("phone", "Phone number", { type: "tel", autoComplete: "tel", required: true })}
      {field("email", "Email (optional)", { type: "email", autoComplete: "email" })}
      <div className="field">
        <label htmlFor="type">Enquiry type</label>
        <select id="type" value={f.type} onChange={set("type")}>{types.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      {field("interest", "Product or service of interest")}
      {field("location", "Location (state and city)", { required: true })}
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" rows="4" value={f.message} onChange={set("message")} aria-invalid={!!errors.message} />
        {errors.message && <p className="error">{errors.message}</p>}
      </div>
      <button className="btn btn-gold" type="submit">Continue in WhatsApp</button>
      <p className="small" role="status">
        {sent
          ? "WhatsApp should now be open with your details. Press Send there to deliver your message."
          : "This opens WhatsApp with your details filled in. Your message is only sent when you press Send."}
      </p>
    </form>
  );
}
