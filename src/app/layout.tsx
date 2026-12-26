import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "@/styles/site.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Motion } from "@/components/Motion";
import { pages } from "@/content/pages";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  ...pageMetadata("/"),
  alternates: undefined,
  metadataBase: siteUrl ?? undefined,
  title: { default: pages["/"].title, template: `%s — ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.contact.github }],
  creator: site.name,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#111215" },
  ],
};

/* Marks that scripts run, so reveal animations hide content only when they can show it again. */
const jsFlag = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>
        {children}
        <Motion />
      </body>
    </html>
  );
}
