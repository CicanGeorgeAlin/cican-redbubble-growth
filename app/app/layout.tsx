import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "CICAN GROWTH — Creator Workspace", description: "A focused workspace to discover, create, optimize and grow." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
