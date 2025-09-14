import "../styles/globals.css";
import type { Metadata } from "next";
import Navbar from "../components/navbar";
import ThemeProvider from "../components/theme-provider";
import Footer from "../components/footer";

export const metadata: Metadata = {
  title: "Eden • AI Projects",
  description: "A fast hub of AI experiments, games, and apps.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="container mx-auto flex-1 px-4 py-6">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
