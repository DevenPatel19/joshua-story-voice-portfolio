import type { ReactNode } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

type SiteLayoutProps = {
  children: ReactNode;
};

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <main className="page-container">
      <Header />
      <Navbar />

      <div className="content-layout">
        <Sidebar />
        <section className="page-content">{children}</section>
      </div>
    </main>
  );
}