"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  ArrowUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigation, type Page } from "./NavigationContext";
import { ThemeToggle } from "./ThemeToggle";

const navLinks: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "Rooms", page: "rooms" },
  { label: "About", page: "about" },
  { label: "Gallery", page: "gallery" },
  { label: "Contact", page: "contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTransparent, setIsTransparent] = useState(true);
  const { currentPage, navigate } = useNavigation();
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Make navbar solid on non-home pages
  useEffect(() => {
    setIsTransparent(currentPage === "home");
  }, [currentPage]);

  const handleNavClick = (page: Page) => {
    navigate(page);
    setIsMobileMenuOpen(false);
  };

  const navBg =
    isTransparent && !isScrolled
      ? "bg-transparent"
      : theme === "dark"
        ? "bg-[#0f1729]/95 backdrop-blur-md"
        : "bg-white/95 backdrop-blur-md";

  const textColor =
    isTransparent && !isScrolled
      ? "text-white"
      : theme === "dark"
        ? "text-foreground"
        : "text-foreground";

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg} ${
          isScrolled ? "shadow-sm" : ""
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.button
              onClick={() => handleNavClick("home")}
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div
                className={`text-xl lg:text-2xl font-bold tracking-wide font-[family-name:var(--font-playfair)] ${textColor}`}
              >
                <span className={isTransparent && !isScrolled ? "text-gold" : "text-gold"}>
                  Paradiso
                </span>
                <span className={isTransparent && !isScrolled ? "text-white" : "text-ocean"}>
                  {" "}Bay
                </span>
              </div>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors rounded-full hover:bg-white/10 dark:hover:bg-white/5 ${
                    currentPage === link.page
                      ? isTransparent && !isScrolled
                        ? "text-gold"
                        : "text-ocean dark:text-gold"
                      : textColor + " hover:text-ocean dark:hover:text-ocean"
                  }`}
                >
                  {link.label}
                  {currentPage === link.page && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-gold rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Right side actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={() => handleNavClick("booking")}
                  className="hidden sm:flex bg-ocean hover:bg-ocean/90 text-white rounded-full px-5 text-sm font-medium shadow-sm"
                >
                  Book Now
                </Button>
              </motion.div>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden rounded-full hover:bg-white/10"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className={`h-5 w-5 ${textColor}`} />
                ) : (
                  <Menu className={`h-5 w-5 ${textColor}`} />
                )}
              </Button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-background shadow-2xl"
            >
              <div className="p-6 pt-20 flex flex-col h-full">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.page}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleNavClick(link.page)}
                      className={`text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                        currentPage === link.page
                          ? "bg-ocean/10 text-ocean dark:text-gold"
                          : "hover:bg-muted text-foreground"
                      }`}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </div>
                <div className="mt-6">
                  <Button
                    onClick={() => handleNavClick("booking")}
                    className="w-full bg-ocean hover:bg-ocean/90 text-white rounded-full py-6 text-base font-medium"
                  >
                    Book Now
                  </Button>
                </div>
                <div className="mt-auto space-y-4 pt-6 border-t border-border">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>reservations@paradisobay.com</span>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Instagram className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Twitter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to top button */}
      <AnimatePresence>
        {isScrolled && currentPage === "home" && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-30 bg-ocean text-white rounded-full p-3 shadow-lg hover:bg-ocean/90 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
