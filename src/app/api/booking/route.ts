import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { guest, room, checkIn, checkOut, guests, total } = body;

    if (!guest?.firstName || !guest?.lastName || !guest?.email) {
      return NextResponse.json(
        { error: "Missing required guest information" },
        { status: 400 }
      );
    }

    if (!room?.id || !checkIn || !checkOut) {
      return NextResponse.json(
        { error: "Missing required booking details" },
        { status: 400 }
      );
    }

    const confirmationNumber = `PB-${Date.now().toString(36).toUpperCase()}`;

    const booking = {
      id: `booking-${Date.now()}`,
      confirmationNumber,
      guest: {
        firstName: guest.firstName,
        lastName: guest.lastName,
        email: guest.email,
        phone: guest.phone || null,
      },
      room: {
        id: room.id,
        name: room.name,
        category: room.category,
      },
      dates: {
        checkIn,
        checkOut,
        nights: Math.max(
          1,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        ),
      },
      guests,
      pricing: {
        subtotal: room.price * Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))),
        serviceFee: Math.round(total * 0.1),
        tax: Math.round(total * 0.08),
        total,
      },
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        message: "Booking confirmed successfully",
        booking,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Paradiso Bay Resort Booking API",
    endpoints: {
      "POST /api/booking": "Create a new booking",
    },
  });
}
