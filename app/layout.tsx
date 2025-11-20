import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExamPrep Pro - Master Your Exams",
  description: "Comprehensive exam preparation platform with MCQs, flashcards, and theory notes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
