import type { Metadata } from "next";
import { siteName } from "../site-config";

export const metadata: Metadata = {
  title: `CMS Dashboard | ${siteName}`,
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <h1>CMS Dashboard</h1>;
}
