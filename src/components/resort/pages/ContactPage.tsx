"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Facebook,
  Instagram,
  Twitter,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
    color: "text-ocean",
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      "reservations@paradisobay.com",
      "info@paradisobay.com",
    ],
    color: "text-forest",
  },
  {
    icon: MapPin,
    title: "Address",
    details: [
      "123 Paradise Cove Drive",
      "Coral Bay, Tropical Islands 12345",
    ],
    color: "text-sand",
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: [
      "Reception: 24/7",
      "Reservations: Mon-Sun, 8am-10pm",
    ],
    color: "text-gold",
  },
];

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Page Header */}
      <section className="relative py-20 bg-navy dark:bg-[#0a0f1a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/gallery/lobby.png"
            alt=""
            className="w-full h-full object-cover"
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
              Get in Touch
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white">
              Contact Us
            </h1>
            <p className="mt-4 text-white/60 text-lg max-w-2xl mx-auto">
              We&apos;d love to hear from you. Reach out for reservations,
              inquiries, or anything else.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-cream dark:bg-[#0f1729]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-16"
          >
            {contactInfo.map((info, index) => (
              <motion.div key={info.title} variants={fadeUp} custom={index}>
                <Card className="border-0 shadow-lg text-center h-full">
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-full bg-background flex items-center justify-center mx-auto mb-4 ${info.color}`}
                    >
                      <info.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold mb-2">{info.title}</h3>
                    {info.details.map((detail) => (
                      <p key={detail} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-ocean font-medium text-sm tracking-widest uppercase mb-3">
                Send a Message
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-6">
                We&apos;d Love to
                <br />
                <span className="text-gold">Hear From You</span>
              </h2>

              {isSubmitted ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Thank you for reaching out. We&apos;ll get back to you
                      within 24 hours.
                    </p>
                    <Button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="rounded-full"
                    >
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="mt-1.5 rounded-xl"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="mt-1.5 rounded-xl"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="mt-1.5 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        placeholder="How can we help?"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            subject: e.target.value,
                          })
                        }
                        className="mt-1.5 rounded-xl"
                      />
                      {errors.subject && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          message: e.target.value,
                        })
                      }
                      className="mt-1.5 rounded-xl"
                      rows={5}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {errors.message}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-ocean hover:bg-ocean/90 text-white rounded-full py-6 font-semibold"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="sticky top-28">
                <p className="text-ocean font-medium text-sm tracking-widest uppercase mb-3">
                  Our Location
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-6">
                  Find Us on the{" "}
                  <span className="text-gold">Map</span>
                </h2>

                <Card className="border-0 shadow-lg overflow-hidden">
                  <div className="relative h-80 lg:h-96 bg-muted">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.952912260219!2d3.3792057!3d6.5243793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos!5e0!3m2!1sen!2sng!4v1683000000000!5m2!1sen!2sng"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </Card>

                {/* Social Links */}
                <Card className="border-0 shadow-lg mt-6">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Follow Us</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Stay connected with us on social media for the latest
                      updates, offers, and stunning resort photography.
                    </p>
                    <div className="flex gap-3">
                      {[
                        { icon: Facebook, label: "Facebook" },
                        { icon: Instagram, label: "Instagram" },
                        { icon: Twitter, label: "Twitter" },
                        { icon: MessageCircle, label: "WhatsApp" },
                      ].map(({ icon: Icon, label }) => (
                        <button
                          key={label}
                          className="w-10 h-10 rounded-full bg-ocean/10 hover:bg-ocean hover:text-white flex items-center justify-center transition-all group"
                          aria-label={label}
                        >
                          <Icon className="h-4 w-4 text-ocean group-hover:text-white" />
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
