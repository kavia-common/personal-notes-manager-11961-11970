import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Notes — Personal Notes Manager",
  description: "Create, edit, search, and manage personal notes with markdown.",
  applicationName: "Personal Notes Manager",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
