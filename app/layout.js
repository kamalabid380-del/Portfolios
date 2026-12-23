import "./globals.css";

export const metadata = {
  title: "Abid Kamal — Social Media Marketing & 3D Logo Designer",
  description: "Social Media Marketing and professional 3D Logo Designing by Abid Kamal in Lahore, Pakistan. Build your online presence and a memorable brand identity.",
  metadataBase: new URL("https://portfolios-tan-beta.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Abid Kamal — Social Media Marketing & 3D Logo Designer",
    description: "Social Media Marketing and professional 3D Logo Designing.",
    url: "https://portfolios-tan-beta.vercel.app",
    siteName: "Abid Kamal Portfolio",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
