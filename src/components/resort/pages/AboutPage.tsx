"use client";

import { motion } from "framer-motion";
import {
  Award,
  Globe,
  Heart,
  Leaf,
  Star,
  Users,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sparkles,
  TreePine,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigation } from "../NavigationContext";
import { teamMembers } from "@/data/resort-data";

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

const highlights = [
  {
    icon: Award,
    title: "Award-Winning Excellence",
    description:
      "Recognized by Travel & Leisure, Condé Nast Traveler, and Forbes Travel Guide as one of the world's top luxury resorts for five consecutive years. Our commitment to exceptional service and guest satisfaction has earned us over 50 international awards and accolades, making us a benchmark for luxury hospitality in the tropical resort industry.",
  },
  {
    icon: Leaf,
    title: "Sustainable Luxury",
    description:
      "We believe luxury and sustainability go hand in hand. Our resort operates on 100% renewable energy, features a zero-waste kitchen, and supports local conservation efforts through our marine biology research center. Every aspect of our operations, from the organic linens to the reef-safe sunscreen provided to guests, reflects our deep commitment to preserving the natural paradise that surrounds us.",
  },
  {
    icon: Users,
    title: "Personalized Service",
    description:
      "With a staff-to-guest ratio of 3:1, our dedicated team anticipates your every need. From your personal butler to our talented chefs who can customize any dish to your dietary preferences, every interaction is designed to create a truly personalized and memorable experience that exceeds your expectations and creates lasting memories.",
  },
  {
    icon: Globe,
    title: "Cultural Immersion",
    description:
      "Immerse yourself in the rich local culture through curated experiences including traditional cooking classes, guided village tours, artisan workshops, and sunset ceremonies. Our partnerships with local communities ensure authentic cultural exchanges while providing economic opportunities and preserving traditional crafts and practices for future generations.",
  },
];

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50+", label: "International Awards" },
  { value: "98%", label: "Guest Satisfaction" },
  { value: "200+", label: "Dedicated Staff" },
];

export function AboutPage() {
  const { navigate } = useNavigation();

  return (
    <div className="pt-20 lg:pt-24">
      {/* Page Header */}
      <section className="relative py-24 bg-navy dark:bg-[#0a0f1a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/about/resort-exterior.png"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
              Our Story
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white">
              About Paradiso Bay
            </h1>
            <p className="mt-4 text-white/60 text-lg max-w-2xl mx-auto">
              Where luxury meets nature in perfect harmony
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-cream dark:bg-[#0f1729]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 -mt-16"
          >
            {stats.map((stat, index) => (
              <motion.div key={stat.label} variants={fadeUp} custom={index}>
                <Card className="text-center border-0 shadow-lg p-6">
                  <p className="text-3xl sm:text-4xl font-bold text-ocean font-[family-name:var(--font-playfair)]">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden h-[400px] lg:h-[500px]">
                <Image
                  src="/images/about/resort-exterior.png"
                  alt="Paradiso Bay Resort exterior"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-ocean font-medium text-sm tracking-widest uppercase mb-3">
                Our Journey
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-6">
                A Vision Born from
                <br />
                <span className="text-gold">Paradise</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2010 by a group of passionate hospitality visionaries,
                  Paradiso Bay Resort was born from a simple yet profound dream: to
                  create a sanctuary where discerning travelers could reconnect with
                  nature without compromising on luxury. The founders spent two years
                  exploring the world&apos;s most beautiful coastlines before
                  discovering this untouched stretch of paradise, where crystal-clear
                  waters meet powder-white sand and lush tropical forests.
                </p>
                <p>
                  From the very beginning, sustainability was at the core of our
                  philosophy. Every building was designed to complement the natural
                  landscape, constructed using locally sourced materials and
                  traditional building techniques. Our architects worked hand-in-hand
                  with environmental scientists to ensure that the resort&apos;s
                  footprint would be minimal while maximizing the guest experience.
                  The result is a property that feels as though it has always been
                  part of this magical landscape.
                </p>
                <p>
                  Today, Paradiso Bay Resort stands as a testament to what can be
                  achieved when luxury, sustainability, and genuine warmth come
                  together. Our team of over 200 dedicated professionals, many of
                  whom are from the local community, share a common goal: to create
                  moments of pure joy and relaxation for every guest who walks
                  through our doors. We invite you to discover the Paradiso Bay
                  difference and create your own unforgettable story.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-ocean dark:bg-[#0d2137] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <motion.div variants={fadeUp} custom={0}>
              <Card className="bg-white/10 backdrop-blur-sm border border-white/10 text-white h-full">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-gold" />
                  </div>
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] mb-4">
                    Our Mission
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    To create extraordinary experiences that nourish the soul,
                    inspire the mind, and celebrate the beauty of our natural
                    surroundings. We are committed to providing impeccable
                    hospitality while safeguarding the environment and enriching
                    the communities we call home. Every decision we make, from the
                    ingredients in our kitchens to the partnerships we form, is
                    guided by our unwavering dedication to excellence and
                    sustainability.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={fadeUp} custom={1}>
              <Card className="bg-white/10 backdrop-blur-sm border border-white/10 text-white h-full">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-4">
                    <Sparkles className="h-6 w-6 text-gold" />
                  </div>
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] mb-4">
                    Our Vision
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    To be the world&apos;s most beloved luxury resort, recognized
                    not only for our exceptional standards of comfort and service
                    but also for our pioneering approach to sustainable luxury.
                    We envision a future where luxury travel and environmental
                    stewardship are inseparable, where every guest leaves not only
                    refreshed and rejuvenated but also inspired to be a conscious
                    traveler and caretaker of our planet.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 lg:py-28 bg-background">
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
              Why Choose Us
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)]"
            >
              Resort <span className="text-gold">Highlights</span>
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
            {highlights.map((item, index) => (
              <motion.div key={item.title} variants={fadeUp} custom={index}>
                <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-ocean/10 rounded-full flex items-center justify-center mb-4">
                      <item.icon className="h-6 w-6 text-ocean" />
                    </div>
                    <h3 className="text-xl font-semibold font-[family-name:var(--font-playfair)] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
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
              The People Behind
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-playfair)]"
            >
              Meet Our <span className="text-gold">Team</span>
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div key={member.id} variants={fadeUp} custom={index}>
                <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="img-zoom h-64 relative">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold">
                        {member.name}
                      </h3>
                      <p className="text-gold text-sm">{member.role}</p>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-playfair)]"
            >
              Ready to Experience Paradiso Bay?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="mt-4 text-muted-foreground text-lg"
            >
              Let us create an unforgettable experience tailored just for you.
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate("booking")}
                className="bg-ocean hover:bg-ocean/90 text-white rounded-full px-8"
              >
                Book Your Stay
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("contact")}
                className="rounded-full px-8"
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
