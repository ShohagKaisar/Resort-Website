"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type Page =
  | "home"
  | "rooms"
  | "room-details"
  | "booking"
  | "about"
  | "gallery"
  | "contact";

interface NavigationContextType {
  currentPage: Page;
  navigate: (page: Page) => void;
  selectedRoomId: string | null;
  selectRoom: (id: string) => void;
  bookingData: BookingData | null;
  setBookingData: (data: BookingData) => void;
}

export interface BookingData {
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
}

const NavigationContext = createContext<NavigationContextType | undefined>(
  undefined
);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [bookingData, setBookingDataState] = useState<BookingData | null>(null);

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const selectRoom = useCallback((id: string) => {
    setSelectedRoomId(id);
  }, []);

  const setBookingData = useCallback((data: BookingData) => {
    setBookingDataState(data);
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        currentPage,
        navigate,
        selectedRoomId,
        selectRoom,
        bookingData,
        setBookingData,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
}
