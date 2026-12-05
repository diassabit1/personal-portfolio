import type { Metadata } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { httpsUrl } from "@/data/profile";
const site = httpsUrl(process.env.SITE_URL);
export const metadata: Metadata = {
  title: "Dias Sabit — Software Engineering Portfolio",
  description:
    "Projects, interests and learning goals of Dias Sabit, a Software Engineering student at Astana IT University.",
  ...(site
    ? { metadataBase: new URL(site), alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title: "Dias Sabit — Engineering Portfolio",
    description:
      "Full-stack projects, algorithms and AI-assisted engineering in Astana.",
    type: "website",
    ...(site
      ? {
          url: site,
          images: [
            {
              url: "/terrain-study.png",
              alt: "Cobalt wireframe terrain study",
            },
          ],
        }
      : {}),
  },
};
const init =
  "try{document.documentElement.dataset.theme=localStorage.getItem('dias-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{}";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
