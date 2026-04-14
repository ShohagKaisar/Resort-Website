"use client";

import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowRight,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigation } from "./NavigationContext";

export function Footer() {
  const { navigate } = useNavigation();

  return (
    <footer className="bg-navy text-white/80 dark:bg-[#0a0f1a] dark:text-white/70">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-playfair)]">
                Stay Updated
              </h3>
              <p className="text-white/60 mt-1">
                Subscribe for exclusive offers and resort updates
              </p>
            </div>
            <div className="flex w-full max-w-md gap-2">
              <Input
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-full px-5 focus:border-gold"
              />
              <Button className="bg-gold hover:bg-gold/90 text-navy rounded-full px-6 shrink-0 font-medium">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="text-2xl font-bold font-[family-name:var(--font-playfair)] mb-4">
              <span className="text-gold">Paradiso</span>
              <span className="text-white"> Bay</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Experience the perfect blend of luxury and nature at our
              award-winning tropical resort. Where every moment becomes an
              unforgettable memory.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold/80 transition-colors group"
                >
                  <Icon className="h-4 w-4 text-white group-hover:text-navy" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Our Rooms", page: "rooms" as const },
                { label: "About Us", page: "about" as const },
                { label: "Gallery", page: "gallery" as const },
                { label: "Contact", page: "contact" as const },
                { label: "Book Now", page: "booking" as const },
              ].map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-white/60 hover:text-gold transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Experiences
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="hover:text-gold transition-colors cursor-pointer">
                Spa & Wellness
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                Water Sports
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                Fine Dining
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                Island Tours
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                Sunset Cruises
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                Yoga & Meditation
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                <span>
                  123 Paradise Cove Drive,
                  <br />
                  Coral Bay, Tropical Islands 12345
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>reservations@paradisobay.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Paradiso Bay Resort. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <button className="hover:text-white/60 transition-colors">
              Privacy Policy
            </button>
            <button className="hover:text-white/60 transition-colors">
              Terms of Service
            </button>
            <button className="hover:text-white/60 transition-colors">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
