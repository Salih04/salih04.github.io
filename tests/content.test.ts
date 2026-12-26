import { describe, expect, it } from "vitest";
import * as profile from "@/content/profile";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

/** Every human-readable string in a value, skipping link targets. */
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) if (k !== "href") strings(v, out);
  }
  return out;
}

const all = strings({ site, pages, ...profile }).join("\n");
const project = (id: string) => profile.projects.find((p) => p.id === id)!;

describe("content matches the CV", () => {
  it("uses the CV headline, not a job title Salih does not hold", () => {
    expect(site.headline).toBe("MSc Data Science student · Backend and data engineering");
    expect(all).not.toMatch(/\bSoftware Engineer\b(?! Intern|ing)/);
    expect(all).not.toMatch(/Backend Engineer\b(?!ing)/);
    expect(all).not.toMatch(/Technical Lead|Maintainer/);
  });

  it("presents the MSc as in progress", () => {
    expect(site.study.status).toBe("student");
    expect(profile.education[0]?.period).toMatch(/expected/);
  });

  it("lists every internship from the CV, newest first", () => {
    expect(profile.experience.map((j) => `${j.role}|${j.org}|${j.period}`)).toEqual([
      "Backend Engineering Intern|Crytek|05/2026 – 07/2026",
      "Quality Assurance Intern|Crytek|02/2026 – 04/2026",
      "Software Developer Intern|PKF Teknoloji|09/2025 – 02/2026",
      "Software Engineering Intern|BizMED Sinerji Bilişim|07/2025 – 08/2025",
    ]);
  });

  it("describes FinanceIQ as the bachelor thesis and PIT-Kernel as the MSc work", () => {
    expect(project("financeiq").kind).toBe("Bachelor thesis");
    expect(project("financeiq").context).toMatch(/Bahçeşehir/);
    expect(project("pit-kernel").kind).toBe("MSc research");
  });

  it("keeps PIT-Kernel without a link until the paper is submitted", () => {
    expect(project("pit-kernel").link).toBeUndefined();
    expect(JSON.stringify(profile)).not.toMatch(/financeiq-pit-kernel/);
  });

  it("presents SAMS as a team of two that is not in use", () => {
    expect(project("sams").kind).toMatch(/team of two/);
    expect(project("sams").context).toMatch(/not yet in use/);
    expect(all).not.toMatch(/\b(online|live system|in production)\b/i);
  });

  it("never publishes a phone number, home address or date of birth", () => {
    expect(all).not.toMatch(/\+41|Friedensgasse|4056|8 May 2004|born/);
    expect(site.contact.email).toBe("");
  });
});
