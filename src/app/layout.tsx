import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Group iSOURCe | Futuristic Tech & Creative Solutions',
  description: 'Discover Group iSOURCe: a leading tech and creative brand specializing in modern 3D illusions, cinematic UI, and immersive digital experiences with a dark, futuristic aesthetic.',
  keywords: ["Group iSOURCe, tech, creative, 3D illusion, futuristic website, cinematic UI, digital experience, AI, virtual reality, immersive, innovation, design, software, development, black and purple theme, neon effects"],
  openGraph: {
    "title": "Group iSOURCe | Futuristic Tech & Creative Solutions",
    "description": "Discover Group iSOURCe: a leading tech and creative brand specializing in modern 3D illusions, cinematic UI, and immersive digital experiences with a dark, futuristic aesthetic.",
    "url": "https://www.groupisource.com",
    "siteName": "Group iSOURCe",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/3d-render-abstract-background-with-floating-cyber-particles_1048-14513.jpg",
        "alt": "Futuristic 3D illusion of data flow"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Group iSOURCe | Futuristic Tech & Creative Solutions",
    "description": "Discover Group iSOURCe: a leading tech and creative brand specializing in modern 3D illusions, cinematic UI, and immersive digital experiences with a dark, futuristic aesthetic.",
    "images": [
      "http://img.b2bpic.net/free-photo/3d-render-abstract-background-with-floating-cyber-particles_1048-14513.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
