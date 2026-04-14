"use client";

import { motion } from "framer-motion";
import {
  ChevronDown,
  Star,
  ArrowRight,
  Waves,
  Sparkles,
  Umbrella,
  UtensilsCrossed,
  Calendar,
  Users,
  Play,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigation } from "../NavigationContext";
import { amenities, testimonials, rooms, galleryItems } from "@/data/resort-data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const iconMap: Record<string, React.ElementType> = {
  Waves,
  Sparkles,
  Umbrella,
  UtensilsCrossed,
};

export function HomePage() {
  const { navigate, selectRoom } = useNavigation();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.png"
            alt="Paradiso Bay Resort aerial view"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2 mb-8 border border-white/20"
          >
            <Star className="h-4 w-4 text-gold fill-gold" />
            <span className="text-white/90 text-sm font-medium tracking-wide">
              Award-Winning Luxury Resort
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white font-[family-name:var(--font-playfair)] leading-tight text-luxury-shadow"
          >
            Experience Luxury
            <br />
            <span className="text-gold">&amp; Nature</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Book your perfect getaway today. Immerse yourself in pristine beaches,
            world-class dining, and unforgettable sunsets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={() => navigate("booking")}
              size="lg"
              className="bg-gold hover:bg-gold/90 text-navy rounded-full px-8 text-base font-semibold shadow-lg shadow-gold/30 transition-all hover:shadow-gold/50"
            >
              Book Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              onClick={() => navigate("rooms")}
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10 rounded-full px-8 text-base font-medium backdrop-blur-sm transition-all"
            >
              Explore Rooms
            </Button>
          </motion.div>

          {/* Quick Booking Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mt-16 bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 max-w-3xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <Calendar className="h-5 w-5 text-gold shrink-0" />
                <div className="text-left">
                  <p className="text-white/60 text-xs">Check-in</p>
                  <p className="text-white text-sm font-medium">
                    Select Date
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <Calendar className="h-5 w-5 text-gold shrink-0" />
                <div className="text-left">
                  <p className="text-white/60 text-xs">Check-out</p>
                  <p className="text-white text-sm font-medium">
                    Select Date
                  </p>
                </div>
              </div>
              <Button
                onClick={() => navigate("booking")}
                className="bg-gold hover:bg-gold/90 text-navy rounded-xl h-full font-semibold"
              >
                Check Availability
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="h-6 w-6 text-white/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 lg:py-28 bg-cream dark:bg-[#0f1729]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-ocean dark:text-ocean font-medium text-sm tracking-widest uppercase mb-3"
            >
              What We Offer
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)]"
            >
              World-Class <span className="text-gold">Amenities</span>
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="gold-line w-24 mx-auto mt-6"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {amenities.map((amenity, index) => {
              const IconComponent = iconMap[amenity.icon] || Waves;
              return (
                <motion.div key={amenity.id} variants={fadeUp} custom={index}>
                  <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 bg-card">
                    <div className="img-zoom h-56 relative">
                      <Image
                        src={amenity.image}
                        alt={amenity.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-ocean" />
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold font-[family-name:var(--font-playfair)] mb-2">
                        {amenity.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {amenity.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16"
          >
            <div>
              <motion.p
                variants={fadeUp}
                custom={0}
                className="text-ocean dark:text-ocean font-medium text-sm tracking-widest uppercase mb-3"
              >
                Accommodations
              </motion.p>
              <motion.h2
                variants={fadeUp}
                custom={1}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)]"
              >
                Our Finest <span className="text-gold">Rooms</span>
              </motion.h2>
              <motion.div
                variants={fadeUp}
                custom={2}
                className="gold-line w-24 mt-6"
              />
            </div>
            <motion.div variants={fadeUp} custom={3}>
              <Button
                onClick={() => navigate("rooms")}
                variant="outline"
                className="mt-6 sm:mt-0 border-ocean text-ocean hover:bg-ocean hover:text-white rounded-full"
              >
                View All Rooms
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {rooms.slice(0, 3).map((room, index) => (
              <motion.div key={room.id} variants={fadeUp} custom={index}>
                <Card
                  className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 bg-card cursor-pointer"
                  onClick={() => {
                    selectRoom(room.id);
                    navigate("room-details");
                  }}
                >
                  <div className="img-zoom h-64 relative">
                    <Image
                      src={room.images[0]}
                      alt={room.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-4 right-4 bg-gold text-navy text-xs font-semibold px-3 py-1 rounded-full">
                      From ${room.price}/night
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full capitalize">
                        {room.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold font-[family-name:var(--font-playfair)]">
                        {room.name}
                      </h3>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 text-gold fill-gold" />
                        <span className="font-medium">{room.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {room.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {room.features.map((feature) => (
                        <span
                          key={feature}
                          className="text-xs bg-muted px-3 py-1 rounded-full text-muted-foreground"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full border-ocean text-ocean hover:bg-ocean hover:text-white rounded-full group-hover:bg-ocean group-hover:text-white transition-colors"
                    >
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-28 bg-ocean dark:bg-[#0d2137] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-gold font-medium text-sm tracking-widest uppercase mb-3"
            >
              Guest Reviews
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white"
            >
              What Our Guests Say
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="gold-line w-24 mx-auto mt-6"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {testimonials.slice(0, 4).map((testimonial, index) => (
              <motion.div key={testimonial.id} variants={fadeUp} custom={index}>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 h-full hover:bg-white/15 transition-all duration-300">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-gold fill-gold"
                      />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-6 italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-white/50 text-xs">
                        {testimonial.location}
                      </p>
                    </div>
                    <span className="text-xs text-gold bg-gold/10 px-3 py-1 rounded-full">
                      {testimonial.roomType}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-20 lg:py-28 bg-cream dark:bg-[#0f1729]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-ocean dark:text-ocean font-medium text-sm tracking-widest uppercase mb-3"
            >
              Visual Journey
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)]"
            >
              Our <span className="text-gold">Gallery</span>
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="gold-line w-24 mx-auto mt-6"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {galleryItems.slice(0, 8).map((item, index) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                custom={index}
                className={`img-zoom rounded-xl overflow-hidden cursor-pointer ${
                  index === 0 || index === 5
                    ? "md:col-span-2 md:row-span-2"
                    : ""
                }`}
                onClick={() => navigate("gallery")}
              >
                <div className="relative h-48 md:h-full min-h-48">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <Play className="h-8 w-8 text-white opacity-0 hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Button
              onClick={() => navigate("gallery")}
              variant="outline"
              className="border-ocean text-ocean hover:bg-ocean hover:text-white rounded-full"
            >
              View Full Gallery
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/sunset-view.png"
            alt="Sunset view"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white"
            >
              Ready for Your
              <br />
              <span className="text-gold">Dream Vacation?</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="mt-6 text-white/70 text-lg max-w-2xl mx-auto"
            >
              Create unforgettable memories at Paradiso Bay Resort. Book now and
              save up to 30% on your tropical escape.
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                onClick={() => navigate("booking")}
                size="lg"
                className="bg-gold hover:bg-gold/90 text-navy rounded-full px-8 text-base font-semibold shadow-lg"
              >
                Reserve Your Stay
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 rounded-full px-8 text-base font-medium"
                onClick={() => navigate("contact")}
              >
                Contact Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
