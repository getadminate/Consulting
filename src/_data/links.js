// Works out where "Book a discovery call" buttons go, from site.json.
import { readFileSync } from "node:fs";

export default function () {
  const site = JSON.parse(readFileSync(new URL("./site.json", import.meta.url), "utf8"));
  const booking = String(site.booking_url || "").trim();
  return {
    cta: booking || "/contact/",
    ctaExternal: Boolean(booking),
  };
}
