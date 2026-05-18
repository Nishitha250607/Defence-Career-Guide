import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { state, dispatch } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Why Defence", id: "why-defence" },
    { label: "Joining Guide", id: "joining-guide" },
    { label: "Preparation", id: "preparation" },
    { label: "Book Store", id: "bookstore" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="relative flex items-center justify-center w-12 h-12 shrink-0">
            {/* Outer gold ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#C9A84C] via-[#E8C96A] to-[#8B6914] p-[2px]">
              <div className="w-full h-full rounded-full bg-[#0a1a0a]" />
            </div>
            {/* Emblem image — background removed, centered */}
            <img
              src="/army-emblem.png"
              alt="Indian Army Emblem"
              className="relative z-10 w-9 h-9 object-contain drop-shadow-[0_0_4px_rgba(201,168,76,0.6)]"
            />
          </div>
          <span className="font-serif font-bold text-xl tracking-tight hidden sm:block">
            My Defence Dream
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors uppercase tracking-wider"
            >
              {link.label}
            </button>
          ))}
          <Button
            variant="outline"
            size="icon"
            className="relative border-primary/20 hover:bg-primary/5 hover:text-primary"
            onClick={() => dispatch({ type: "SET_CHECKOUT_OPEN", payload: true })}
          >
            <ShoppingCart className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <Button
            variant="outline"
            size="icon"
            className="relative"
            onClick={() => dispatch({ type: "SET_CHECKOUT_OPEN", payload: true })}
          >
            <ShoppingCart className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-foreground"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b shadow-lg py-4 px-4 flex flex-col gap-4 md:hidden">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-left text-sm font-medium text-foreground/80 hover:text-primary transition-colors uppercase tracking-wider py-2 border-b border-border/50"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
