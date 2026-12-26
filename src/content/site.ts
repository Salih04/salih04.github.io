/**
 * Identity and contact for the site.
 *
 * Everything in src/content is public. It is scanned by
 * scripts/public-boundary.mjs on every build (see docs/PUBLIC_BOUNDARY.md).
 * Phone number, home address and date of birth are never published here.
 */

export const site = {
  name: "Salih Camcı",
  /** Matches the CV and LinkedIn headline. */
  headline: "MSc Data Science student · Backend and data engineering",
  study: { degree: "MSc Data Science", institution: "University of Basel", status: "student" },
  description:
    "Salih Camcı, MSc Data Science student at the University of Basel: backend and data engineering, three backend and database internships, research on point-in-time data.",
  /**
   * Public contact channels. `email` stays empty until a public address is
   * chosen; components only render the channels that are set.
   */
  contact: {
    email: "",
    github: "https://github.com/Salih04",
    linkedin: "https://www.linkedin.com/in/salih-camci/",
  } as { email: string; github: string; linkedin: string },
} as const;
