/**
 * Single editable source of truth for the 8 mandatory fields.
 * Section 5.4 update validation:
 *   1) Change `version` from "v1.0.0" to "v1.1.0"
 *   2) Update `lastUpdated` and add a short visible change note in index.html
 *   3) Commit and push to main to trigger automatic redeployment on Vercel
 */
const APP_CONFIG = {
  message: "Hello World!",
  university: "Central University of Ecuador (Universidad Central del Ecuador)",
  career: "Information Systems Engineering",
  subject: "Web Programming",
  group: "[GROUP_NUMBER]",
  members: [
    "Sebastián Ismael Escuntar Magno",
    "Ioshua Gabriel Rosero Montaño",
    "Brayann Rodrigo Sango Pilapaña",
    "Jhostin Anderson Molina Panchi",
    "Fernando Santiago Lincango Callatasig"
  ],
  platform: "Vercel",
  version: "v1.0.0",
  lastUpdated: "December 21, 2026"
};
