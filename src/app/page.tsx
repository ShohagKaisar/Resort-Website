"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/resort/Navbar";
import { Footer } from "@/components/resort/Footer";
import { useNavigation } from "@/components/resort/NavigationContext";
import { HomePage } from "@/components/resort/pages/HomePage";
import { RoomsPage } from "@/components/resort/pages/RoomsPage";
import { RoomDetailsPage } from "@/components/resort/pages/RoomDetailsPage";
import { BookingPage } from "@/components/resort/pages/BookingPage";
import { AboutPage } from "@/components/resort/pages/AboutPage";
import { GalleryPage } from "@/components/resort/pages/GalleryPage";
import { ContactPage } from "@/components/resort/pages/ContactPage";

export default function Page() {
  const { currentPage } = useNavigation();

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "rooms":
        return <RoomsPage />;
      case "room-details":
        return <RoomDetailsPage />;
      case "booking":
        return <BookingPage />;
      case "about":
        return <AboutPage />;
      case "gallery":
        return <GalleryPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
