import { Link, useLocation } from "wouter";
import { useState } from "react";
import { usePinAuth } from "@/hooks/usePinAuth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  MessageSquare,
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/executive-summary", label: "Executive Summary" },
  { href: "/proof-of-value", label: "Proof of Value" },
  { href: "/p-toket", label: "P-Toket", featured: true },
  { href: "/deep-dives", label: "Deep Dives" },
  { href: "/workflows", label: "Workflows" },
  { href: "/tools", label: "Tools" },
  { href: "/glossary", label: "Glossary" },
  { href: "/knowledge-centre", label: "Knowledge Centre" },
  { href: "/wallet-demo", label: "Wallet Demo" },
  { href: "/co-creation", label: "Co-Creation" },
  { href: "/documents", label: "Documents" },
];

export default function Navigation() {
  const [location] = useLocation();
  const { user, isAuthenticated, logout } = usePinAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Euroclear Red top accent bar - unmistakable brand signal */}
      <div className="h-1 ec-red-gradient" />
      <header className="sticky top-0 z-50 border-b border-border bg-white/98 backdrop-blur-sm" style={{ height: "80px" }}>
        <div className="container h-full flex items-center justify-between">
          {/* Logo / Brand - Finternet Blue (the maker) */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg fi-blue-gradient flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-foreground text-base leading-tight group-hover:text-[#CC3333] transition-colors font-sans tracking-tight">
                Atomium
              </span>
              <span className="text-[10px] text-[#002FA7] leading-tight font-sans font-medium">
                by Finternet Labs
              </span>
            </div>
          </Link>

          {/* Desktop Nav - active states in Euroclear Red */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`px-3 py-2 rounded-lg text-[13px] font-sans font-medium transition-all relative ${
                      isActive
                        ? "text-[#CC3333] bg-[#CC3333]/5 font-semibold"
                        : item.featured
                          ? "text-[#CC3333] hover:text-[#A82828] hover:bg-[#CC3333]/5"
                          : "text-muted-foreground hover:text-[#CC3333] hover:bg-[#CC3333]/5"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-0.5 bg-[#CC3333] rounded-full" />
                    )}
                  </span>
                </Link>
              );
            })}
            <Link href="/chat">
              <span className="ml-2 flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-sans font-medium ec-red-gradient text-white hover:opacity-90 transition-opacity shadow-sm">
                <MessageSquare className="w-3.5 h-3.5" />
                AI Assistant
              </span>
            </Link>
          </nav>

          {/* User / Auth */}
          <div className="flex items-center gap-2">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 font-sans">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline text-sm">{user.name || user.email}</span>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium font-sans">{user.name || "User"}</p>
                    <p className="text-xs text-muted-foreground font-sans">{user.email}</p>
                    {user.organization && (
                      <p className="text-xs text-muted-foreground mt-0.5 font-sans">{user.organization}</p>
                    )}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-[#CC3333] font-sans">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button size="sm" className="text-sm font-sans rounded-full ec-red-gradient text-white border-0 hover:opacity-90">
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-white">
                <div className="flex flex-col gap-1 mt-8">
                  {/* Red accent line in mobile menu */}
                  <div className="ec-divider mb-4" />
                  {NAV_ITEMS.map((item) => {
                    const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span
                          className={`block px-4 py-3 rounded-lg text-sm font-sans font-medium transition-colors ${
                            isActive
                              ? "text-[#CC3333] bg-[#CC3333]/5 border-l-2 border-l-[#CC3333]"
                              : item.featured
                                ? "text-[#CC3333] hover:bg-[#CC3333]/5"
                                : "text-muted-foreground hover:text-[#CC3333] hover:bg-[#CC3333]/5"
                          }`}
                        >
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                  <Link href="/chat" onClick={() => setMobileOpen(false)}>
                    <span className="block px-4 py-3 rounded-lg text-sm font-sans font-medium text-[#CC3333]">
                      AI Assistant
                    </span>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
