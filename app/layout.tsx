import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackSync – Sync Slack Status Across All Workspaces",
  description: "Automatically sync your Slack status and presence across multiple workspaces. Perfect for freelancers and consultants juggling multiple organizations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0e98d654-18b8-496f-bd2f-d6a23abb315b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
