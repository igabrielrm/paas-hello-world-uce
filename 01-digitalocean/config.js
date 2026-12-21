/**
 * Single editable source of truth for the 8 mandatory fields.
 * Section 5.4 update validation:
 *   1) Change `version` from "v1.0.0" to "v1.1.0"
 *   2) Update `lastUpdated` if needed
 *   3) Commit and push to main to trigger automatic redeployment on DigitalOcean App Platform
 */
const APP_CONFIG = {
  message: "Hello World!",
  university: "Central University of Ecuador (Universidad Central del Ecuador)",
  career: "Information Systems Engineering",
  subject: "Web Programming",
  group: "Group 5",
  members: [
    "Sebastián Ismael Escuntar Magno",
    "Ioshua Gabriel Rosero Montaño",
    "Brayann Rodrigo Sango Pilapaña",
    "Jhostin Anderson Molina Panchi",
    "Fernando Santiago Lincango Callatasig"
  ],
  platform: "DigitalOcean App Platform",
  version: "v1.1.0",
  lastUpdated: "December 21, 2026"
};
