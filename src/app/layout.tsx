import "./globals.css";
import { FontLoader } from "../components/ui/FontLoader";
import { Navbar } from "../components/ui/Navbar";
import { LivePresence } from "../components/ui/LivePresence";
import { Footer } from "../components/ui/Footer";
import { CursorRing } from "../components/ui/CursorRing";

export const metadata = {
  title: "SolidCare",
  description: "Begeleiding, toezicht en ondersteuning die werkelijk aansluit.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <FontLoader />
        <CursorRing />
        <Navbar />
        <LivePresence />
        {children}
        <Footer />
      </body>
    </html>
  );
}
