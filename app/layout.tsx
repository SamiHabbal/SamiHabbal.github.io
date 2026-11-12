import "./css/style.css";

import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-next",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-next",
  display: "swap",
});

export const metadata = {
  title: "Sami Habbal — Computer Engineering",
  description:
    "Sami Habbal is a Computer Engineering (Co-op) student at the University of Guelph working across ML, robotics, systems, and test automation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="bg-ink font-inter tracking-tight text-neutral-300 antialiased selection:bg-red-100 selection:text-white">
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          {children}
        </div>
      </body>
    </html>
  );
}
