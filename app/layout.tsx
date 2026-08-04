import type { Metadata } from "next";
import "./globals.css";

const [repositoryOwner, repositoryName] = (process.env.GITHUB_REPOSITORY ?? "/").split("/");
const isUserPages = repositoryName.endsWith(".github.io");
const siteUrl = repositoryOwner
  ? `https://${repositoryOwner.toLowerCase()}.github.io${isUserPages ? "/" : `/${repositoryName}/`}`
  : "http://localhost:3000/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "CloudPath — My Cloud Engineering Journey",
  description: "An aspiring cloud engineer documenting the journey from fundamentals to production-ready cloud systems.",
  openGraph: {
    title: "CloudPath — My Cloud Engineering Journey",
    description: "Building my future in the cloud. Learn, build, document, repeat.",
    images: [{ url: "og.jpg", width: 1200, height: 630, alt: "CloudPath — Building my future in the cloud" }],
  },
  twitter: { card: "summary_large_image", images: ["og.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
