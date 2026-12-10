import "./globals.css";
import { DM_Sans, IBM_Plex_Mono, Syne } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import eventsData from "@/data/events.json";

const searchItems = eventsData.map((e) => ({ id: e.event_id, name: e.event_name, status: e.status }));

const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-mono", display: "swap" });
const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });

export const metadata = {
  title: "Xsolla EventIQ",
  description: "Data intelligence dashboard for Americas gaming events: prep, activity, ROI and forward strategy. Sample data.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dm.variable} ${plex.variable} ${syne.variable}`}>
      <body>
        <Sidebar />
        <main className="min-h-screen px-5 pb-24 pt-8 md:ml-[232px] md:px-9 md:pb-12"><Topbar items={searchItems} />{children}</main>
      </body>
    </html>
  );
}
