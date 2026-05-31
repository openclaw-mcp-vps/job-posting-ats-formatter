import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATS Formatter – Format Job Posts for Every ATS Platform",
  description: "Convert job descriptions into optimized formats for LinkedIn, Indeed, Greenhouse, Workday, and more. Built for recruiters and HR teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d675fe67-c286-446a-9c61-169641bbd6cf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
