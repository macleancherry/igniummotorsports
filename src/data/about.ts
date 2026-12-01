/**
 * About page content: who Ignium is, what we race, what we offer.
 *
 * Plain hand-edited text — no database. Set `recruitment.open` to true when
 * the team is taking new drivers again, and add the application form link.
 * New drivers always come in through the form: there is deliberately no
 * public Discord invite link anywhere on the site.
 */

export const recruitment = {
  open: false,
  // The application form. While recruitment is paused the button reads
  // "Register your interest"; when open it reads "Apply to join".
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScJ8VLFBN528oF9JC4qoIvUAjLCz2GQQhISlF50eOPnNYFCUA/viewform",
};

export const offers: string[] = [
  "GT3 endurance racing throughout the year",
  "Cars in every iRacing Special Event",
  "Regular team racing, which we're looking to expand",
  "Team paints for 80+ cars",
  "Shared setups, and help developing them",
  "Telemetry to compare driving and improve",
  "An active Discord",
  "Drivers willing to help each other improve",
  "Support for league racing",
  "People to talk to about how your race went when your family has stopped pretending to care",
];
