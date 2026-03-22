import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";

interface PortalLayoutProps {
  children: ReactNode;
  hideNav?: boolean;
  hideFooter?: boolean;
}

export default function PortalLayout({ children, hideNav, hideFooter }: PortalLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground">
      {!hideNav && <Navigation />}
      <main className="flex-1">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
