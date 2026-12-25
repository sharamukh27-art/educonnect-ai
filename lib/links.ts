import { site } from "./site";

export const mapsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

/** Empty until a WhatsApp number is set in lib/site.ts, so the site never shows a dead link. */
export const whatsappUrl = () =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.name}, I would like to ask about admission.`)}`
    : "";
