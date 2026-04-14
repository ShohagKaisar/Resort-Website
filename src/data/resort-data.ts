export interface Room {
  id: string;
  name: string;
  category: "deluxe" | "suite" | "villa";
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  shortDescription: string;
  features: string[];
  amenities: string[];
  maxGuests: number;
  size: string;
  bedType: string;
  rating: number;
  reviews: number;
  available: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  roomType: string;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "rooms" | "amenities" | "dining" | "nature" | "events";
}

export const rooms: Room[] = [
  {
    id: "deluxe-ocean",
    name: "Deluxe Ocean View",
    category: "deluxe",
    price: 299,
    originalPrice: 399,
    images: ["/images/rooms/deluxe-room.png"],
    description:
      "Step into a world of refined comfort with our Deluxe Ocean View room. Featuring floor-to-ceiling windows that frame breathtaking panoramic views of the turquoise ocean, this elegantly appointed room offers a serene retreat for the discerning traveler. The room is thoughtfully designed with natural materials and a soothing neutral palette that complements the stunning coastal surroundings. Wake up to the gentle sound of waves and enjoy your morning coffee on the private balcony while watching the sunrise paint the sky in shades of gold and pink. The luxurious king-size bed is dressed in premium Egyptian cotton linens, ensuring a restful night's sleep. The spacious marble bathroom features a deep soaking tub, rain shower, and premium toiletries, creating a spa-like experience in the comfort of your own room. Modern amenities include a 55-inch smart TV, complimentary high-speed Wi-Fi, a well-stocked minibar, and an in-room safe. Whether you're here for a romantic getaway or a relaxing solo retreat, the Deluxe Ocean View room provides the perfect blend of luxury, comfort, and natural beauty.",
    shortDescription:
      "Elegant room with panoramic ocean views, king-size bed, and marble bathroom with soaking tub.",
    features: [
      "Ocean View",
      "King Bed",
      "Private Balcony",
      "Marble Bathroom",
    ],
    amenities: [
      "Free Wi-Fi",
      "Smart TV",
      "Minibar",
      "Air Conditioning",
      "Room Service",
      "In-room Safe",
      "Coffee Machine",
      "Bathrobes",
      "Premium Toiletries",
      "Daily Housekeeping",
    ],
    maxGuests: 2,
    size: "45 sqm",
    bedType: "King Size",
    rating: 4.8,
    reviews: 234,
    available: true,
  },
  {
    id: "deluxe-garden",
    name: "Deluxe Garden View",
    category: "deluxe",
    price: 249,
    originalPrice: 329,
    images: ["/images/rooms/deluxe-room.png"],
    description:
      "Our Deluxe Garden View room offers a tranquil oasis surrounded by lush tropical gardens. This beautifully designed room features large windows that overlook meticulously landscaped grounds filled with exotic flowers, swaying palm trees, and peaceful water features. The interior blends contemporary luxury with natural island charm, using sustainable wood furnishings and locally inspired decor. The room includes a plush queen-size bed with premium linens, a writing desk, and a comfortable seating area perfect for unwinding after a day of exploration. The en-suite bathroom is appointed with natural stone finishes, a walk-in rain shower, and organic bath products. Guests can enjoy complimentary tropical fruits upon arrival, a curated minibar, and 24-hour room service. Step out onto your private terrace to enjoy the fragrant garden breeze and the sounds of tropical birds. This room is ideal for nature lovers seeking a peaceful and rejuvenating escape from the everyday hustle and bustle.",
    shortDescription:
      "Tranquil room overlooking lush tropical gardens with queen-size bed and private terrace.",
    features: [
      "Garden View",
      "Queen Bed",
      "Private Terrace",
      "Stone Bathroom",
    ],
    amenities: [
      "Free Wi-Fi",
      "Smart TV",
      "Minibar",
      "Air Conditioning",
      "Room Service",
      "In-room Safe",
      "Coffee Machine",
      "Bathrobes",
      "Organic Toiletries",
      "Daily Housekeeping",
    ],
    maxGuests: 2,
    size: "40 sqm",
    bedType: "Queen Size",
    rating: 4.7,
    reviews: 189,
    available: true,
  },
  {
    id: "premier-suite",
    name: "Premier Ocean Suite",
    category: "suite",
    price: 549,
    originalPrice: 699,
    images: ["/images/rooms/suite-room.png"],
    description:
      "Indulge in the epitome of coastal luxury with our Premier Ocean Suite, a sprawling 85-square-meter sanctuary designed for those who demand the finest. This exquisite suite features a separate living room and bedroom, both offering uninterrupted views of the sparkling ocean through expansive floor-to-ceiling windows. The living area is furnished with a plush sofa, armchairs, and a dining table for intimate meals, while the bedroom boasts a sumptuous king-size bed with premium linens and pillow menu. The suite includes not one but two private balconies, perfect for enjoying morning coffee or evening cocktails while watching the sunset. The oversized marble bathroom features a freestanding soaking tub positioned to capture ocean views, a separate walk-in rain shower with body jets, dual vanities, and a walk-in closet. Additional amenities include a 65-inch smart TV in each room, a Nespresso machine, a curated wine selection, and a dedicated butler service. The Premier Ocean Suite is the ultimate choice for couples celebrating special occasions or travelers seeking an extraordinary luxury experience.",
    shortDescription:
      "Spacious 85sqm suite with separate living area, two balconies, butler service, and ocean views.",
    features: [
      "Panoramic Ocean View",
      "King Bed",
      "2 Balconies",
      "Separate Living Room",
    ],
    amenities: [
      "Free Wi-Fi",
      "2x Smart TV",
      "Premium Minibar",
      "Nespresso Machine",
      "Wine Selection",
      "Butler Service",
      "Air Conditioning",
      "Room Service",
      "Walk-in Closet",
      "Daily Housekeeping",
      "Pillow Menu",
      "Bathrobes & Slippers",
    ],
    maxGuests: 3,
    size: "85 sqm",
    bedType: "King Size",
    rating: 4.9,
    reviews: 156,
    available: true,
  },
  {
    id: "family-suite",
    name: "Family Garden Suite",
    category: "suite",
    price: 479,
    originalPrice: 599,
    images: ["/images/rooms/suite-room.png"],
    description:
      "Our Family Garden Suite is thoughtfully designed to accommodate families with children, offering generous space and thoughtful amenities that make everyone feel at home. This 75-square-meter suite features two interconnected bedrooms — a master bedroom with a king-size bed and a second bedroom with twin beds — connected by a shared living area. The living room includes a comfortable sofa bed, a dining table, and a dedicated entertainment center with gaming consoles to keep the little ones entertained. Both bedrooms have en-suite bathrooms with child-friendly fixtures, and the master bathroom includes a deep soaking tub for parents to relax. The suite opens onto a spacious private terrace that overlooks the resort's tropical gardens and features a small plunge pool, perfect for cooling off on warm days. Families also enjoy complimentary access to the Kids Club, children's welcome amenities, babysitting services upon request, and a special children's menu for room service. The Family Garden Suite ensures that both parents and children have an unforgettable vacation experience.",
    shortDescription:
      "75sqm suite with two bedrooms, living area, private terrace with plunge pool, and kids amenities.",
    features: [
      "Garden View",
      "2 Bedrooms",
      "Private Terrace",
      "Plunge Pool",
    ],
    amenities: [
      "Free Wi-Fi",
      "Smart TV",
      "Gaming Console",
      "Minibar",
      "Kids Club Access",
      "Babysitting Service",
      "Air Conditioning",
      "Room Service",
      "2x En-suite Bathrooms",
      "Daily Housekeeping",
      "Children's Welcome Pack",
      "High Chair Available",
    ],
    maxGuests: 5,
    size: "75 sqm",
    bedType: "King + Twin",
    rating: 4.8,
    reviews: 203,
    available: true,
  },
  {
    id: "beach-villa",
    name: "Beachfront Villa",
    category: "villa",
    price: 899,
    originalPrice: 1099,
    images: ["/images/rooms/villa-room.png"],
    description:
      "Experience the pinnacle of tropical luxury in our Beachfront Villa, an exclusive 120-square-meter retreat positioned just steps from the pristine white sand beach. This magnificent villa features a private entrance and is surrounded by a walled tropical garden that ensures complete privacy. The villa comprises a spacious master bedroom with a king-size bed and an additional guest bedroom, both with en-suite bathrooms featuring outdoor rain showers. The open-plan living and dining area is elegantly furnished with natural rattan and teak pieces, creating a seamless indoor-outdoor living experience. The highlight of the villa is the private infinity pool that appears to merge with the ocean beyond, complete with sun loungers and a shaded poolside pavilion. A fully equipped gourmet kitchen allows for private cooking, or our personal chef can prepare meals in-villa upon request. Additional luxury touches include a private outdoor soaking tub, a yoga deck, complimentary use of a bicycle, and a dedicated villa host available around the clock. This is luxury living at its finest, perfect for those seeking an unforgettable beachfront experience.",
    shortDescription:
      "120sqm beachfront villa with private infinity pool, 2 bedrooms, gourmet kitchen, and villa host.",
    features: [
      "Beachfront",
      "2 Bedrooms",
      "Private Infinity Pool",
      "Gourmet Kitchen",
    ],
    amenities: [
      "Free Wi-Fi",
      "Smart TV",
      "Full Kitchen",
      "Private Chef Available",
      "Villa Host",
      "Bicycle",
      "Air Conditioning",
      "Room Service",
      "Outdoor Shower",
      "Yoga Deck",
      "Soaking Tub",
      "Beach Towels & Chairs",
    ],
    maxGuests: 4,
    size: "120 sqm",
    bedType: "King + Queen",
    rating: 5.0,
    reviews: 98,
    available: true,
  },
  {
    id: "ocean-villa",
    name: "Overwater Ocean Villa",
    category: "villa",
    price: 1299,
    originalPrice: 1599,
    images: ["/images/rooms/villa-room.png"],
    description:
      "Our most exclusive accommodation, the Overwater Ocean Villa, offers an unparalleled luxury experience sitting above the crystal-clear waters of the bay. This 150-square-meter architectural masterpiece features a glass floor panel in the living area, allowing you to watch marine life swimming beneath your feet. The villa boasts a master bedroom with a king-size bed positioned to face the ocean, a second bedroom with twin beds, and a spacious living area with designer furnishings. Both bedrooms feature en-suite bathrooms with premium fixtures, and the master bathroom includes an overwater soaking tub with direct ocean views. Step out onto your expansive private deck to find an infinity plunge pool, comfortable daybeds, and direct ladder access to the lagoon for snorkeling among tropical fish. The villa comes with a personal concierge, complimentary sunrise breakfast delivered by canoe, and exclusive access to a private overwater dining platform for romantic dinners under the stars. Every detail has been crafted to create the most memorable and luxurious vacation experience imaginable.",
    shortDescription:
      "150sqm overwater villa with glass floor, private pool, lagoon access, and personal concierge.",
    features: [
      "Overwater",
      "2 Bedrooms",
      "Glass Floor",
      "Lagoon Access",
    ],
    amenities: [
      "Free Wi-Fi",
      "2x Smart TV",
      "Personal Concierge",
      "Canoe Breakfast",
      "Overwater Dining",
      "Snorkel Equipment",
      "Air Conditioning",
      "Room Service",
      "Private Deck",
      "Plunge Pool",
      "Champagne Welcome",
      "Butler Service",
    ],
    maxGuests: 4,
    size: "150 sqm",
    bedType: "King + Twin",
    rating: 5.0,
    reviews: 67,
    available: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    location: "New York, USA",
    avatar: "",
    rating: 5,
    text: "Paradiso Bay Resort exceeded every expectation we had. The Overwater Villa was absolutely breathtaking — waking up to the sound of waves and watching fish swim beneath the glass floor was surreal. The staff remembered our names from day one and went above and beyond to make our anniversary unforgettable. The private dining experience on the overwater platform was the highlight of our trip. We are already planning our return visit!",
    roomType: "Overwater Ocean Villa",
  },
  {
    id: "2",
    name: "James Chen",
    location: "Singapore",
    avatar: "",
    rating: 5,
    text: "This resort is a true gem. The attention to detail is remarkable, from the beautifully designed rooms to the impeccable service. The spa treatments were world-class, and the infinity pool with its ocean backdrop was simply magical. Our children loved the Kids Club, which gave us parents some much-needed relaxation time. The food at the restaurants was exceptional, especially the seafood. I would rate this as one of the best resort experiences we have ever had.",
    roomType: "Family Garden Suite",
  },
  {
    id: "3",
    name: "Emma Williams",
    location: "London, UK",
    avatar: "",
    rating: 5,
    text: "From the moment we arrived, we felt like royalty. The Beachfront Villa was stunning, with the private infinity pool being the perfect spot for sunset cocktails. What really sets Paradiso Bay apart is the genuine warmth of the staff. They surprised us with a birthday cake and decorated our villa when they learned it was my husband's birthday. The yoga sessions at sunrise on the beach were a wonderful touch. An absolutely perfect getaway!",
    roomType: "Beachfront Villa",
  },
  {
    id: "4",
    name: "Carlos Rodriguez",
    location: "Barcelona, Spain",
    avatar: "",
    rating: 5,
    text: "I have traveled to luxury resorts across the world, and Paradiso Bay stands out as truly exceptional. The architecture seamlessly blends with nature, creating a sense of harmony and tranquility. The Premier Ocean Suite offered spectacular views and the butler service was impeccable. I particularly enjoyed the private cooking class with the executive chef — a unique and memorable experience. This resort is the gold standard for luxury hospitality.",
    roomType: "Premier Ocean Suite",
  },
];

export const amenities: Amenity[] = [
  {
    id: "1",
    name: "Infinity Pool",
    description:
      "Our stunning oceanfront infinity pool appears to merge seamlessly with the turquoise waters of the bay, creating a breathtaking visual experience. Surrounded by comfortable sun loungers and private cabanas, the pool area is serviced by our poolside bar offering signature tropical cocktails and light refreshments. Open from sunrise to sunset, the pool is heated to the perfect temperature year-round.",
    image: "/images/amenities/pool.png",
    icon: "Waves",
  },
  {
    id: "2",
    name: "Luxury Spa",
    description:
      "Surrender to total relaxation at our world-class spa, where ancient healing traditions meet modern wellness techniques. Our spa features eight treatment rooms including two couples' suites, a traditional steam room, a sauna, and a relaxation lounge with herbal tea service. Choose from an extensive menu of treatments including Balinese massage, hot stone therapy, facials, and body wraps, all using premium organic products.",
    image: "/images/amenities/spa.png",
    icon: "Sparkles",
  },
  {
    id: "3",
    name: "Private Beach",
    description:
      "Enjoy exclusive access to our pristine 500-meter stretch of powdery white sand beach, consistently rated among the most beautiful in the region. The beach is equipped with comfortable loungers, umbrellas, and a dedicated beach attendant service. Water sports equipment including kayaks, paddleboards, and snorkeling gear are available complimentary for guests. Beach barbecues and bonfire events are hosted regularly.",
    image: "/images/amenities/beach.png",
    icon: "Umbrella",
  },
  {
    id: "4",
    name: "Fine Dining",
    description:
      "Embark on a culinary journey at our three distinctive restaurants. The Ocean Grill offers fresh seafood with panoramic sea views, Sakura presents authentic Japanese cuisine with a modern twist, and La Terrazza serves Mediterranean-inspired dishes using locally sourced organic ingredients. For a truly special occasion, our chefs can create bespoke private dining experiences on the beach or on your private villa deck.",
    image: "/images/amenities/restaurant.png",
    icon: "UtensilsCrossed",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Isabella Fontaine",
    role: "General Manager",
    image: "/images/about/resort-exterior.png",
    bio: "With over 20 years of luxury hospitality experience across leading resorts in the Maldives, Bali, and the Caribbean, Isabella brings a wealth of expertise and passion to Paradiso Bay. Her vision of creating a resort that harmonizes luxury with nature has been the driving force behind our exceptional guest experiences.",
  },
  {
    id: "2",
    name: "Chef Marco Rossi",
    role: "Executive Chef",
    image: "/images/amenities/restaurant.png",
    bio: "A Michelin-trained chef with a passion for blending local flavors with international techniques, Chef Marco leads our culinary team with creativity and precision. His farm-to-table philosophy ensures that every dish celebrates the finest locally sourced ingredients, creating memorable dining experiences for our guests.",
  },
  {
    id: "3",
    name: "Dr. Amara Patel",
    role: "Spa Director",
    image: "/images/amenities/spa.png",
    bio: "A certified wellness expert with advanced degrees in Ayurvedic medicine and modern spa therapies, Dr. Amara has curated our spa menu to offer transformative wellness journeys. Her holistic approach to well-being ensures that each guest receives a personalized treatment plan that rejuvenates body, mind, and spirit.",
  },
  {
    id: "4",
    name: "David Nakamura",
    role: "Head of Experiences",
    image: "/images/amenities/beach.png",
    bio: "An adventure enthusiast and certified marine naturalist, David designs unique experiences that connect guests with the natural beauty of our surroundings. From private sunset sailing trips to guided coral reef snorkeling adventures, he ensures every moment at Paradiso Bay is filled with wonder and discovery.",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    src: "/images/gallery/lobby.png",
    alt: "Resort Lobby",
    category: "rooms",
  },
  {
    id: "2",
    src: "/images/rooms/deluxe-room.png",
    alt: "Deluxe Ocean View Room",
    category: "rooms",
  },
  {
    id: "3",
    src: "/images/rooms/suite-room.png",
    alt: "Premier Ocean Suite",
    category: "rooms",
  },
  {
    id: "4",
    src: "/images/rooms/villa-room.png",
    alt: "Beachfront Villa",
    category: "rooms",
  },
  {
    id: "5",
    src: "/images/amenities/pool.png",
    alt: "Infinity Pool",
    category: "amenities",
  },
  {
    id: "6",
    src: "/images/amenities/spa.png",
    alt: "Luxury Spa",
    category: "amenities",
  },
  {
    id: "7",
    src: "/images/amenities/beach.png",
    alt: "Private Beach",
    category: "nature",
  },
  {
    id: "8",
    src: "/images/amenities/restaurant.png",
    alt: "Fine Dining Restaurant",
    category: "dining",
  },
  {
    id: "9",
    src: "/images/gallery/garden.png",
    alt: "Tropical Garden",
    category: "nature",
  },
  {
    id: "10",
    src: "/images/gallery/fitness.png",
    alt: "Fitness Center",
    category: "amenities",
  },
  {
    id: "11",
    src: "/images/gallery/sunset-view.png",
    alt: "Sunset View from Balcony",
    category: "nature",
  },
  {
    id: "12",
    src: "/images/gallery/events.png",
    alt: "Wedding and Events Venue",
    category: "events",
  },
  {
    id: "13",
    src: "/images/gallery/kids-club.png",
    alt: "Kids Club",
    category: "amenities",
  },
  {
    id: "14",
    src: "/images/gallery/pool-bar.png",
    alt: "Pool Bar",
    category: "dining",
  },
  {
    id: "15",
    src: "/images/about/resort-exterior.png",
    alt: "Resort Exterior",
    category: "nature",
  },
  {
    id: "16",
    src: "/images/hero-bg.png",
    alt: "Aerial Resort View",
    category: "nature",
  },
];
