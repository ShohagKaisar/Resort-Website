"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Lock,
  Calendar,
  Users,
  Mail,
  Phone,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useNavigation } from "../NavigationContext";
import { rooms } from "@/data/resort-data";

const steps = [
  { id: 1, label: "Your Details" },
  { id: 2, label: "Room Selection" },
  { id: 3, label: "Payment" },
  { id: 4, label: "Confirmation" },
];

export function BookingPage() {
  const { navigate, bookingData } = useNavigation();
  const [currentStep, setCurrentStep] = useState(bookingData ? 3 : 1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [guestDetails, setGuestDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const [selectedRoomId, setSelectedRoomId] = useState(bookingData?.roomId || "");
  const [checkIn, setCheckIn] = useState(bookingData?.checkIn || "");
  const [checkOut, setCheckOut] = useState(bookingData?.checkOut || "");
  const [guests, setGuests] = useState(bookingData?.guests || 2);

  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId) || rooms[0];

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

  const subtotal = selectedRoom.price * nights;
  const serviceFee = Math.round(subtotal * 0.1);
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + serviceFee + tax;

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!guestDetails.firstName.trim()) newErrors.firstName = "First name is required";
      if (!guestDetails.lastName.trim()) newErrors.lastName = "Last name is required";
      if (!guestDetails.email.trim()) newErrors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestDetails.email))
        newErrors.email = "Invalid email format";
      if (!guestDetails.phone.trim()) newErrors.phone = "Phone number is required";
    }

    if (step === 2) {
      if (!selectedRoomId) newErrors.room = "Please select a room";
      if (!checkIn) newErrors.checkIn = "Check-in date is required";
      if (!checkOut) newErrors.checkOut = "Check-out date is required";
      if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn))
        newErrors.checkOut = "Check-out must be after check-in";
    }

    if (step === 3) {
      if (!paymentDetails.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
      if (!paymentDetails.cardName.trim()) newErrors.cardName = "Name on card is required";
      if (!paymentDetails.expiry.trim()) newErrors.expiry = "Expiry date is required";
      if (!paymentDetails.cvv.trim()) newErrors.cvv = "CVV is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest: guestDetails,
          room: selectedRoom,
          checkIn,
          checkOut,
          guests,
          total,
        }),
      });
      if (response.ok) {
        setCurrentStep(4);
      }
    } catch {
      setCurrentStep(4);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-background">
      {/* Header */}
      <section className="bg-navy dark:bg-[#0a0f1a] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
              Reservations
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white">
              Book Your Stay
            </h1>
            <p className="mt-4 text-white/60 text-lg">
              Complete your reservation in a few simple steps
            </p>
          </motion.div>
        </div>
      </section>

      {/* Step Indicator */}
      <div className="bg-white dark:bg-card border-b sticky top-16 lg:top-20 z-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      currentStep >= step.id
                        ? "bg-ocean text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.id ? <CheckCircle2 className="h-4 w-4" /> : step.id}
                  </div>
                  <span
                    className={`hidden sm:block text-sm ${
                      currentStep >= step.id
                        ? "text-foreground font-medium"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 sm:w-24 h-0.5 mx-2 ${
                      currentStep > step.id ? "bg-ocean" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 sm:p-8">
                    <h2 className="text-2xl font-semibold font-[family-name:var(--font-playfair)] mb-6">
                      Guest Information
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={guestDetails.firstName}
                          onChange={(e) => setGuestDetails({ ...guestDetails, firstName: e.target.value })}
                          className="mt-1.5 rounded-xl"
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> {errors.firstName}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={guestDetails.lastName}
                          onChange={(e) => setGuestDetails({ ...guestDetails, lastName: e.target.value })}
                          className="mt-1.5 rounded-xl"
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> {errors.lastName}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={guestDetails.email}
                          onChange={(e) => setGuestDetails({ ...guestDetails, email: e.target.value })}
                          className="mt-1.5 rounded-xl"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> {errors.email}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={guestDetails.phone}
                          onChange={(e) => setGuestDetails({ ...guestDetails, phone: e.target.value })}
                          className="mt-1.5 rounded-xl"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> {errors.phone}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="specialRequests">Special Requests</Label>
                        <Textarea
                          id="specialRequests"
                          placeholder="Any special requests or preferences?"
                          value={guestDetails.specialRequests}
                          onChange={(e) => setGuestDetails({ ...guestDetails, specialRequests: e.target.value })}
                          className="mt-1.5 rounded-xl"
                          rows={3}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-6 sm:p-8">
                        <h2 className="text-2xl font-semibold font-[family-name:var(--font-playfair)] mb-6">
                          Select Your Room
                        </h2>
                        <div className="space-y-4">
                          {rooms.map((room) => (
                            <div
                              key={room.id}
                              onClick={() => setSelectedRoomId(room.id)}
                              className={`flex gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                selectedRoomId === room.id
                                  ? "border-ocean bg-ocean/5"
                                  : "border-border hover:border-ocean/30"
                              }`}
                            >
                              <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 relative">
                                <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between">
                                  <h3 className="font-semibold text-sm">{room.name}</h3>
                                  <span className="text-ocean font-bold">
                                    ${room.price}
                                    <span className="text-muted-foreground font-normal text-xs">/night</span>
                                  </span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                  {room.shortDescription}
                                </p>
                                <div className="flex gap-2 mt-2">
                                  {room.features.slice(0, 3).map((f) => (
                                    <span key={f} className="text-xs bg-muted px-2 py-0.5 rounded-full">{f}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        {errors.room && (
                          <p className="text-red-500 text-xs mt-3 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> {errors.room}
                          </p>
                        )}
                        <Separator className="my-6" />
                        <h3 className="text-lg font-semibold mb-4">Stay Dates</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <Label>Check-in *</Label>
                            <Input
                              type="date"
                              value={checkIn}
                              min={new Date().toISOString().split("T")[0]}
                              onChange={(e) => setCheckIn(e.target.value)}
                              className="mt-1.5 rounded-xl"
                            />
                            {errors.checkIn && <p className="text-red-500 text-xs mt-1">{errors.checkIn}</p>}
                          </div>
                          <div>
                            <Label>Check-out *</Label>
                            <Input
                              type="date"
                              value={checkOut}
                              min={checkIn || new Date(Date.now() + 86400000).toISOString().split("T")[0]}
                              onChange={(e) => setCheckOut(e.target.value)}
                              className="mt-1.5 rounded-xl"
                            />
                            {errors.checkOut && <p className="text-red-500 text-xs mt-1">{errors.checkOut}</p>}
                          </div>
                          <div>
                            <Label>Guests</Label>
                            <Select value={String(guests)} onValueChange={(v) => setGuests(Number(v))}>
                              <SelectTrigger className="mt-1.5 rounded-xl">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: selectedRoom.maxGuests }, (_, i) => i + 1).map((n) => (
                                  <SelectItem key={n} value={String(n)}>
                                    {n} Guest{n > 1 ? "s" : ""}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <Card className="border-0 shadow-lg sticky top-36">
                      <CardContent className="p-6">
                        <h3 className="font-semibold mb-4">Booking Summary</h3>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">{selectedRoom.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              ${selectedRoom.price} x {nights} night{nights > 1 ? "s" : ""}
                            </span>
                            <span>${subtotal}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Service fee</span>
                            <span>${serviceFee}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Taxes</span>
                            <span>${tax}</span>
                          </div>
                          <Separator />
                          <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span className="text-ocean">${total}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-6 sm:p-8">
                        <h2 className="text-2xl font-semibold font-[family-name:var(--font-playfair)] mb-2">
                          Payment Details
                        </h2>
                        <p className="text-muted-foreground text-sm mb-6">
                          Your payment information is secure and encrypted
                        </p>
                        <div className="bg-ocean/5 rounded-xl p-4 mb-6 flex items-center gap-3">
                          <ShieldCheck className="h-5 w-5 text-ocean shrink-0" />
                          <p className="text-sm text-muted-foreground">
                            All transactions are secured with 256-bit SSL encryption. We never store your card details.
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="cardNumber">Card Number *</Label>
                            <div className="relative">
                              <Input
                                id="cardNumber"
                                placeholder="1234 5678 9012 3456"
                                value={paymentDetails.cardNumber}
                                onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
                                className="mt-1.5 rounded-xl pr-12"
                                maxLength={19}
                              />
                              <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground mt-1.5" />
                            </div>
                            {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                          </div>
                          <div>
                            <Label htmlFor="cardName">Name on Card *</Label>
                            <Input
                              id="cardName"
                              placeholder="John Doe"
                              value={paymentDetails.cardName}
                              onChange={(e) => setPaymentDetails({ ...paymentDetails, cardName: e.target.value })}
                              className="mt-1.5 rounded-xl"
                            />
                            {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="expiry">Expiry Date *</Label>
                              <Input
                                id="expiry"
                                placeholder="MM/YY"
                                value={paymentDetails.expiry}
                                onChange={(e) => setPaymentDetails({ ...paymentDetails, expiry: e.target.value })}
                                className="mt-1.5 rounded-xl"
                                maxLength={5}
                              />
                              {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                            </div>
                            <div>
                              <Label htmlFor="cvv">CVV *</Label>
                              <div className="relative">
                                <Input
                                  id="cvv"
                                  type="password"
                                  placeholder="123"
                                  value={paymentDetails.cvv}
                                  onChange={(e) => setPaymentDetails({ ...paymentDetails, cvv: e.target.value })}
                                  className="mt-1.5 rounded-xl pr-10"
                                  maxLength={4}
                                />
                                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground mt-1.5" />
                              </div>
                              {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  <div>
                    <Card className="border-0 shadow-lg sticky top-36">
                      <CardContent className="p-6">
                        <h3 className="font-semibold mb-4">Order Summary</h3>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">{selectedRoom.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">{checkIn || "TBD"} to {checkOut || "TBD"}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              {guests} Guest{guests > 1 ? "s" : ""}
                            </span>
                          </div>
                          <Separator />
                          <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span className="text-ocean">${total}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-0 shadow-lg max-w-2xl mx-auto">
                  <CardContent className="p-8 sm:p-12 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    >
                      <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto" />
                    </motion.div>
                    <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] mt-6 mb-2">
                      Booking Confirmed!
                    </h2>
                    <p className="text-muted-foreground mb-8">
                      Thank you for your reservation. A confirmation email has been sent to{" "}
                      {guestDetails.email || "your email"}.
                    </p>
                    <div className="bg-muted/50 rounded-xl p-6 text-left space-y-3">
                      <h3 className="font-semibold">Reservation Details</h3>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <span className="text-muted-foreground">Confirmation #</span>
                        <span className="font-mono font-medium">
                          PB-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                        </span>
                        <span className="text-muted-foreground">Guest Name</span>
                        <span>
                          {guestDetails.firstName} {guestDetails.lastName}
                        </span>
                        <span className="text-muted-foreground">Room</span>
                        <span>{selectedRoom.name}</span>
                        <span className="text-muted-foreground">Check-in</span>
                        <span>{checkIn || "TBD"}</span>
                        <span className="text-muted-foreground">Check-out</span>
                        <span>{checkOut || "TBD"}</span>
                        <span className="text-muted-foreground">Total Paid</span>
                        <span className="font-semibold text-ocean">${total}</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
                      <Button onClick={() => navigate("home")} className="bg-ocean hover:bg-ocean/90 text-white rounded-full">
                        Back to Home
                      </Button>
                      <Button variant="outline" className="rounded-full" onClick={() => navigate("rooms")}>
                        Browse More Rooms
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {currentStep < 4 && (
            <div className="flex justify-between mt-8 max-w-4xl mx-auto">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 1} className="rounded-full">
                Back
              </Button>
              <Button
                onClick={currentStep === 3 ? handleSubmit : handleNext}
                disabled={isSubmitting}
                className="bg-ocean hover:bg-ocean/90 text-white rounded-full px-8"
              >
                {isSubmitting ? "Processing..." : currentStep === 3 ? `Pay $${total}` : "Continue"}
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
