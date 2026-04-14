"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Star, ArrowRight, SlidersHorizontal, Search, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigation } from "../NavigationContext";
import { rooms } from "@/data/resort-data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export function RoomsPage() {
  const { navigate, selectRoom } = useNavigation();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["all", "deluxe", "suite", "villa"];

  const filteredRooms = useMemo(() => {
    let filtered = [...rooms];

    if (activeCategory !== "all") {
      filtered = filtered.filter((r) => r.category === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.shortDescription.toLowerCase().includes(query)
      );
    }

    filtered = filtered.filter((r) => r.price <= maxPrice);

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "size":
        filtered.sort(
          (a, b) =>
            parseInt(b.size) - parseInt(a.size)
        );
        break;
    }

    return filtered;
  }, [activeCategory, sortBy, maxPrice, searchQuery]);

  return (
    <div className="pt-20 lg:pt-24">
      {/* Page Header */}
      <section className="relative py-20 bg-navy dark:bg-[#0a0f1a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/rooms/deluxe-room.png"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
              Accommodations
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white">
              Our Rooms & Suites
            </h1>
            <p className="mt-4 text-white/60 text-lg max-w-2xl mx-auto">
              Discover the perfect accommodation for your tropical getaway, from
              elegant rooms to exclusive villas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-background border-b sticky top-16 lg:top-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex gap-2 overflow-x-auto pb-1 w-full sm:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-ocean text-white shadow-sm"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat === "all"
                    ? "All Rooms"
                    : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search rooms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ocean/20"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="h-4 w-4 text-muted-foreground" />
                  </button>
                )}
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40 rounded-full">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="size">Largest</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="rounded-full border-border"
              >
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="pt-4"
            >
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  Max Price: ${maxPrice}
                </span>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="flex-1 accent-ocean"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMaxPrice(2000)}
                  className="text-xs"
                >
                  Reset
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Room Grid */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground mb-8">
            Showing {filteredRooms.length} room
            {filteredRooms.length !== 1 ? "s" : ""}
          </p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredRooms.map((room, index) => (
              <motion.div key={room.id} variants={fadeUp} custom={index}>
                <Card
                  className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 bg-card cursor-pointer h-full"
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
                    {room.originalPrice && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-500 text-white border-0">
                          {Math.round(
                            ((room.originalPrice - room.price) /
                              room.originalPrice) *
                              100
                          )}
                          % OFF
                        </Badge>
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full capitalize">
                        {room.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 text-right">
                      <div className="text-white text-2xl font-bold">
                        ${room.price}
                      </div>
                      {room.originalPrice && (
                        <div className="text-white/60 text-sm line-through">
                          ${room.originalPrice}
                        </div>
                      )}
                      <div className="text-white/60 text-xs">per night</div>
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
                        <span className="text-muted-foreground text-xs">
                          ({room.reviews})
                        </span>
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
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span>{room.size}</span>
                      <span>{room.bedType}</span>
                      <span>Up to {room.maxGuests} guests</span>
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

          {filteredRooms.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No rooms found matching your criteria.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveCategory("all");
                  setMaxPrice(2000);
                  setSearchQuery("");
                }}
                className="mt-4 rounded-full"
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
