"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // New Smooth Scroll Logic
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Only intercept internal hash links
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const elem = document.getElementById(targetId);
      
      if (elem) {
        elem.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        setIsOpen(false); // Close mobile menu if open
      }
    }
  };

  const navLinks = [
    { name: "How it Works", href: "#how-it-works" },
    { name: "Lead Quality", href: "#quality" },
    /** { name: "Case Studies", href: "#cases" },*/
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex justify-between items-center">
        {/* LOGO AREA */}
        <Link href="/" className="flex items-center gap-2">
          <Image 
            src="/logo.svg" 
            alt="SolXGen Media" 
            width={190} 
            height={100} 
            priority 
            className="brightness-0 invert h-8 w-auto"
          />
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-medium text-foreground/80 hover:text-action transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <Link
            href="/audit"
            className="bg-action text-background px-5 py-2.5 rounded-lg text-sm font-bold hover:scale-105 transition-transform"
          >
            Apply Now
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button 
          className="md:hidden text-foreground" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE NAV OVERLAY */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b border-white/10 p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-lg font-medium text-foreground/80 hover:text-action transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Link
            href="/audit"
            onClick={() => setIsOpen(false)}
            className="bg-action text-background text-center py-4 rounded-xl font-bold"
          >
            Apply Now
          </Link>
        </div>
      )}
    </nav>
  );
}