import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t-2 border-t-[#CC3333] bg-white">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded ec-red-gradient flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground font-sans">Atomium</p>
              <p className="text-xs text-muted-foreground font-sans">
                A proposal by <span className="text-[#002FA7]">Finternet Labs</span> for <span className="text-[#CC3333]">Euroclear</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs text-muted-foreground font-sans">
            <Link href="/executive-summary">
              <span className="hover:text-[#CC3333] transition-colors">Executive Summary</span>
            </Link>
            <Link href="/proof-of-value">
              <span className="hover:text-[#CC3333] transition-colors">Proof of Value</span>
            </Link>
            <Link href="/glossary">
              <span className="hover:text-[#CC3333] transition-colors">Glossary</span>
            </Link>
            <Link href="/chat">
              <span className="hover:text-[#CC3333] transition-colors">AI Assistant</span>
            </Link>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground font-sans">Highly Restricted</p>
            <p className="text-xs amber-tagline mt-0.5">"Imagination &gt; Knowledge"</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
