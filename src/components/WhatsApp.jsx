import { waLink, messages, track } from "../lib/whatsapp";

export function WhatsAppLink({ message = messages.general, event, className = "btn btn-gold", children = "Chat on WhatsApp" }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => event && track(event)}
    >
      {children}
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="fab"
      href={waLink(messages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Abeeb Power Technology on WhatsApp"
      onClick={() => track("whatsapp_header_click")}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.800-.8 1-.3.200-.6.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.300-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.300.7a2.800 2.800 0 0 0 1.800-1.300 2.300 2.300 0 0 0 .2-1.300c-.1-.1-.3-.2-.6-.3Z"/>
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
