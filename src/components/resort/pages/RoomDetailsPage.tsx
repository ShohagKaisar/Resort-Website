"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  Users,
  Maximize,
  Bed,
  Bath,
  Wifi,
  Tv,
  Wind,
  Coffee,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useNavigation } from "../NavigationContext";
import { rooms } from "@/data/resort-data";

const amenityIcons: Record<string, React.ElementType> = {
  "Free Wi-Fi": Wifi,
  "Smart TV": Tv,
  "Air Conditioning": Wind,
  "Coffee Machine": Coffee,
  "Room Service": Coffee,
  "In-room Safe": ShieldCheck,
};

export function RoomDetailsPage() {
  const { navigate, selectedRoomId, setBookingData } = useNavigation();
  const room = rooms.find((r) => r.id === selectedRoomId) || rooms[0];

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const allImages = useMemo(() => {
    return room.images.length > 0 ? room.images : ["/images/rooms/deluxe-room.png"];
  }, [room.images]);

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 1;

  const totalPrice = room.price * nights;

  const handleBookNow = () => {
    setBookingData({
      roomId: room.id,
      roomName: room.name,
      checkIn,
      checkOut,
      guests,
      totalPrice,
    });
    navigate("booking");
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Image Gallery */}
      <section className="relative h-[50vh] lg:h-[70vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={allImages[currentImageIndex]}
              alt={room.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
          </motion.div>
        </AnimatePresence>

        {allImages.length > 1 && (
          <>
            <button
              onClick={() =>
                setCurrentImageIndex(
                  (prev) => (prev - 1 + allImages.length) % allImages.length
                )
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors z-10"
            >
              <ArrowLeft className="h-5 w-5 text-white" />
            </button>
            <button
              onClick={() =>
                setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors z-10"
            >
              <ArrowRight className="h-5 w-5 text-white" />
            </button>
          </>
        )}

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {allImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImageIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentImageIndex ? "bg-gold w-6" : "bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>

        <div className="absolute top-6 left-4 sm:left-8 z-10 flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate("home")}
            className="text-white/60 hover:text-white transition-colors"
          >
            Home
          </button>
          <ChevronRight className="h-3 w-3 text-white/40" />
          <button
            onClick={() => navigate("rooms")}
            className="text-white/60 hover:text-white transition-colors"
          >
            Rooms
          </button>
          <ChevronRight className="h-3 w-3 text-white/40" />
          <span className="text-white">{room.name}</span>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="secondary" className="bg-ocean/10 text-ocean capitalize">
                    {room.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(room.rating)
                            ? "text-gold fill-gold"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm font-medium">{room.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({room.reviews} reviews)
                    </span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-4">
                  {room.name}
                </h1>

                <p className="text-muted-foreground leading-relaxed mb-8">
                  {room.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  {[
                    { icon: Maximize, label: "Size", value: room.size },
                    { icon: Bed, label: "Bed Type", value: room.bedType },
                    { icon: Users, label: "Max Guests", value: `${room.maxGuests} Guests` },
                    { icon: Star, label: "Rating", value: `${room.rating}/5.0` },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-muted/50 rounded-xl p-4 text-center">
                      <stat.icon className="h-5 w-5 mx-auto mb-2 text-ocean" />
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                      <p className="text-sm font-semibold mt-1">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <Separator className="my-8" />

                <div>
                  <h2 className="text-xl font-semibold font-[family-name:var(--font-playfair)] mb-4">
                    Room Amenities
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {room.amenities.map((amenity) => {
                      const IconComp = amenityIcons[amenity] || Check;
                      return (
                        <div
                          key={amenity}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-full bg-ocean/10 flex items-center justify-center shrink-0">
                            <IconComp className="h-4 w-4 text-ocean" />
                          </div>
                          <span className="text-sm">{amenity}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="sticky top-28"
              >
                <Card className="border shadow-lg overflow-hidden">
                  <div className="bg-ocean p-6 text-white">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold">${room.price}</span>
                      <span className="text-white/60">/ night</span>
                    </div>
                    {room.originalPrice && (
                      <p className="text-white/50 text-sm mt-1">
                        <span className="line-through">${room.originalPrice}</span>{" "}
                        <span className="text-gold font-medium">
                          Save ${(room.originalPrice - room.price) * nights}
                        </span>
                      </p>
                    )}
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Check-in Date</label>
                      <input
                        type="date"
                        value={checkIn}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ocean/20"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Check-out Date</label>
                      <input
                        type="date"
                        value={checkOut}
                        min={
                          checkIn ||
                          new Date(Date.now() + 86400000).toISOString().split("T")[0]
                        }
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ocean/20"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Guests</label>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setGuests((prev) => Math.max(1, prev - 1))}
                          className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-muted transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <span className="flex-1 text-center font-medium">
                          {guests} Guest{guests > 1 ? "s" : ""}
                        </span>
                        <button
                          onClick={() => setGuests((prev) => Math.min(room.maxGuests, prev + 1))}
                          className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-muted transition-colors"
                        >
                          <span className="text-lg leading-none">+</span>
                        </button>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          ${room.price} x {nights} night{nights > 1 ? "s" : ""}
                        </span>
                        <span>${totalPrice}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Service fee</span>
                        <span>${Math.round(totalPrice * 0.1)}</span>
                      </div>
                      {room.originalPrice && (
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Discount</span>
                          <span>-${(room.originalPrice - room.price) * nights}</span>
                        </div>
                      )}
                      <Separator />
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>
                          $
                          {totalPrice +
                            Math.round(totalPrice * 0.1) -
                            (room.originalPrice
                              ? (room.originalPrice - room.price) * nights
                              : 0)}
                        </span>
                      </div>
                    </div>

                    <Button
                      onClick={handleBookNow}
                      className="w-full bg-ocean hover:bg-ocean/90 text-white rounded-full py-6 text-base font-semibold shadow-lg"
                    >
                      Book Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      Free cancellation up to 48 hours before check-in
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Similar Rooms */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] mb-8">
              Similar Rooms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {rooms
                .filter((r) => r.id !== room.id && r.category === room.category)
                .concat(rooms.filter((r) => r.id !== room.id && r.category !== room.category))
                .slice(0, 3)
                .map((similarRoom) => (
                  <Card
                    key={similarRoom.id}
                    className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => {
                      setCurrentImageIndex(0);
                      setCheckIn("");
                      setCheckOut("");
                      setGuests(2);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    <div className="img-zoom h-48 relative">
                      <Image
                        src={similarRoom.images[0]}
                        alt={similarRoom.name}
                        fill
                        className="object-cover"
                        sizes="33vw"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm">{similarRoom.name}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-ocean">
                          ${similarRoom.price}
                          <span className="text-muted-foreground font-normal text-xs">/night</span>
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-gold fill-gold" />
                          <span className="text-xs">{similarRoom.rating}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
