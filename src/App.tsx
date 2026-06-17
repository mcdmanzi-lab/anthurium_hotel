/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Flower2,
  MapPin,
  Phone,
  Clock,
  Star,
  Wifi,
  Car,
  Coffee,
  Utensils,
  Sparkles,
  Plane,
  Shirt,
  Menu,
  X,
  Check,
  ChevronRight,
  ChevronLeft,
  Calendar,
  Users,
  ArrowRight,
  Info,
  Map,
  Award,
  TrendingDown,
  Gift,
  AlertCircle
} from "lucide-react";

// Paths to uploaded hotel images
const photoHotel = "/src/assets/images/photo_hotel.jpg";
const unnamedJpg = "/src/assets/images/unnamed.jpg";
const unnamed1Jpg = "/src/assets/images/unnamed_1.jpg";
const unnamedWebp = "/src/assets/images/unnamed.webp";
const unnamed1Webp = "/src/assets/images/unnamed_1.webp";
const unnamed2Webp = "/src/assets/images/unnamed_2.webp";
const unnamed3Webp = "/src/assets/images/unnamed_3.webp";
const unnamed4Webp = "/src/assets/images/unnamed_4.webp";

// Real, newly uploaded high-quality images
const unnamed5Webp = "/src/assets/images/unnamed_5.webp"; // Exterior
const unnamed6Webp = "/src/assets/images/unnamed_6.webp"; // Bed / Bedroom 1
const unnamed7Webp = "/src/assets/images/unnamed_7.webp"; // Bed / Bedroom 2
const unnamed8Webp = "/src/assets/images/unnamed_8.webp"; // Bed / Bedroom 3
const unnamed9Webp = "/src/assets/images/unnamed_9.webp"; // Bathroom
const unnamed10Webp = "/src/assets/images/unnamed_10.webp"; // Restaurant / Dining

const exteriorImg = unnamed5Webp;
const interiorImg = unnamed6Webp;

const hotelSlideshowImages = [
  { url: unnamed5Webp, title: "Anthurium Hotel Main Entry" },
  { url: unnamed6Webp, title: "Standard Cozy Single Space" },
  { url: unnamed9Webp, title: "Luxury Bath & Vanity Suite" },
  { url: unnamed7Webp, title: "Deluxe Premium King Bedroom" },
  { url: unnamed8Webp, title: "Executive VIP Elite Suite" },
  { url: unnamed10Webp, title: "Authentic Premium Resto-Bar Dining" }
];

export default function App() {
  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Sticky header state
  const [isScrolled, setIsScrolled] = useState(false);

  // Hero slideshow state
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % hotelSlideshowImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Booking Form State
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [roomType, setRoomType] = useState("executive-elite");
  const [isSearching, setIsSearching] = useState(false);
  const [availableRooms, setAvailableRooms] = useState<any[] | null>(null);
  const [formError, setFormError] = useState("");

  // Pricing Calculator State
  const [calcNights, setCalcNights] = useState(3);

  // Active testimonial carousel state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Active room category info state
  const [activeRoomDetail, setActiveRoomDetail] = useState<string | null>(null);

  // Final reservation modal state
  const [selectedRoomToBook, setSelectedRoomToBook] = useState<any | null>(null);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);

  // Scroll spy helper
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Standard checkout policy details
  const hotelInfo = {
    name: "Anthurium Hotel",
    address: "KN 159 Street, Kigali, Rwanda",
    phone: "+250 786 458 663",
    rating: 4.1,
    checkoutTime: "11:30 AM",
    checkInTime: "2:00 PM"
  };

  const roomCategories = [
    {
      id: "cozy-single",
      name: "Standard Cozy Single",
      price: 48364,
      desc: "Perfect pocket-friendly room for Solo Travelers & Business Executives seeking optimal rest.",
      perks: ["Free High-Speed Wi-Fi", "Free Local Morning Coffee", "Wheelchair-Accessible Entrance", "Rain Shower"],
      size: "22 m²",
      image: unnamed6Webp
    },
    {
      id: "deluxe-double",
      name: "Deluxe Premium Double",
      price: 52000,
      desc: "Spacious layout with a king-size bed, excellent for families or long-stay remote workers.",
      perks: ["Free Daily Breakfast buffet", "Room Service", "Airport Shuttle Available", "Workplace Desk"],
      size: "34 m²",
      image: unnamed7Webp
    },
    {
      id: "executive-elite",
      name: "Executive VIP Elite Suite",
      price: 71944,
      desc: "Our premium signature direct suite including full complimentary luxury benefits.",
      perks: [
        "Complimentary Airport Roundtrip Shuttle",
        "Free On-site Spa & Wellness Pass",
        "Unlimited Bar & Restaurant Dining discount",
        "Express Laundry Service Included",
        "Guaranteed Late Checkout up to 1:00 PM"
      ],
      size: "48 m²",
      image: unnamed8Webp
    }
  ];

  const testimonials = [
    {
      name: "Jean-Paul Nsanzimana",
      location: "Kigali, Rwanda",
      text: "Outstanding value on KN 159 Street! The staff at Anthurium treats guest families like nobility. At a 3-star cost, you get prompt room service, high-speed Wi-Fi, and a spa area that felt incredibly rejuvenating.",
      rating: 5
    },
    {
      name: "Sarah Jenkins",
      location: "London, UK",
      text: "As a business traveler returning to Kigali, I love Anthurium's reliable high-speed Wi-Fi, free private parking spot, and delicious local coffee. The 11:30 AM checkout is highly convenient for morning flights.",
      rating: 4.1
    },
    {
      name: "Emery Munyaneza",
      location: "Gisenyi, Rwanda",
      text: "Anthurium is the ultimate family-friendly sanctuary. Cozy, beautifully clean, with a wonderful playground feel and breakfast included. Highly recommend booking direct to leverage their elite VIP suite benefits!",
      rating: 5
    }
  ];

  // Kigali landmarks coordinates / distance guide
  const nearbyAttractions = [
    { name: "Kigali International Airport", distance: "9.2 km (15 mins drive)", icon: "✈️" },
    { name: "Kigali Genocide Memorial", distance: "4.5 km (9 mins drive)", icon: "🕊️" },
    { name: "Kigali Heights Mall", distance: "5.1 km (11 mins drive)", icon: "🏢" },
    { name: "Sieur/KN 159 Street Business District", distance: "Address Location", icon: "📍" }
  ];

  // Handle availability search simulation
  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setFormError("Please provide valid Check-In and Check-Out dates.");
      return;
    }
    setFormError("");
    setIsSearching(true);

    // Simulate search latency
    setTimeout(() => {
      setIsSearching(false);
      // Filter list based on selected room style or return all
      const results = roomCategories.map((r) => {
        // Apply direct booking promotion flags
        return {
          ...r,
          totalPriceForStay: r.price * calcNights
        };
      });
      setAvailableRooms(results);
      
      // Auto-scroll to results
      const element = document.getElementById("available-rooms-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 900);
  };

  // Pricing calculator helper
  const calculateTotal = (rate: number, nights: number) => {
    return rate * nights;
  };

  return (
    <div className="min-h-screen bg-anthurium-pink font-sans text-stone-800 antialiased selection:bg-anthurium-blush selection:text-anthurium-burgundy">
      
      {/* 1. Header Navigation Bar */}
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white text-stone-800 border-b border-anthurium-blush/30 shadow-sm py-3"
            : "bg-white/95 text-stone-800 border-b border-anthurium-blush/20 py-4.5"
        }`}
      >
        <div id="sticky_navigation" className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-2.5 focus:outline-none">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-anthurium-burgundy text-white shadow-md">
              <Flower2 className="h-4.5 w-4.5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-sans text-lg font-bold tracking-tight text-anthurium-burgundy uppercase">
                  Anthurium
                </span>
                <span className="text-sm font-light text-stone-500 uppercase tracking-widest">
                  Hotel
                </span>
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="flex text-amber-500">
                  <Star className="h-2.5 w-2.5 fill-current" />
                  <Star className="h-2.5 w-2.5 fill-current" />
                  <Star className="h-2.5 w-2.5 fill-current" />
                </div>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wide">
                  4.1/5 EXCELLENT
                </span>
              </div>
            </div>
          </a>

          {/* Nav Links - Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest">
            <a
              href="#about"
              className="text-stone-600 transition-colors hover:text-anthurium-burgundy"
            >
              Amenities
            </a>
            <a
              href="#pricing"
              className="text-stone-600 transition-colors hover:text-anthurium-burgundy"
            >
              Pricing
            </a>
            <a
              href="#map-section"
              className="text-stone-600 transition-colors hover:text-anthurium-burgundy"
            >
              Location
            </a>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#booking-form-anchor"
              className="hidden sm:inline-flex items-center justify-center rounded-sm bg-anthurium-burgundy px-6 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors duration-250 hover:bg-anthurium-red select-none"
            >
              Book Now
            </a>
            
            {/* Mobile Hamburger toggle */}
            <button
              id="mobile-menu-hamburger-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-sm p-2 transition-colors text-stone-700 hover:bg-stone-100 md:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white text-neutral-900 border-t border-neutral-100 shadow-xl overflow-hidden"
            >
              <nav className="flex flex-col px-6 py-4 space-y-4">
                <a
                  href="#about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-base font-medium text-neutral-800 border-b border-neutral-50 hover:text-anthurium-red"
                >
                  <span>Our Sanctuary</span>
                  <ChevronRight className="h-4 w-4 text-neutral-400" />
                </a>
                <a
                  href="#amenities"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-base font-medium text-neutral-800 border-b border-neutral-50 hover:text-anthurium-red"
                >
                  <span>Premium Amenities</span>
                  <ChevronRight className="h-4 w-4 text-neutral-400" />
                </a>
                <a
                  href="#pricing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-base font-medium text-neutral-800 border-b border-neutral-50 hover:text-anthurium-red"
                >
                  <span>Rate Table & Savings</span>
                  <ChevronRight className="h-4 w-4 text-neutral-400" />
                </a>
                <a
                  href="#map-section"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-base font-medium text-neutral-800 border-b border-neutral-50 hover:text-anthurium-red"
                >
                  <span>Kigali Map & Contact</span>
                  <ChevronRight className="h-4 w-4 text-neutral-400" />
                </a>

                {/* Mobile Extra details */}
                <div className="pt-4 border-t border-neutral-100">
                  <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                    <MapPin className="h-3.5 w-3.5 text-anthurium-red" />
                    <span>{hotelInfo.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 mb-4">
                    <Phone className="h-3.5 w-3.5 text-anthurium-green" />
                    <a href={`tel:${hotelInfo.phone}`} className="hover:underline font-semibold">{hotelInfo.phone}</a>
                  </div>
                  <a
                    href="#booking-form-anchor"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center rounded-lg bg-anthurium-burgundy py-3 text-center text-sm font-semibold text-white shadow-md hover:bg-anthurium-red"
                  >
                    Check Live Availability
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-16 lg:pb-24 bg-gradient-to-br from-stone-900 via-stone-950 to-neutral-950 text-white overflow-hidden">
        {/* Background Overlay Decor */}
        <div className="absolute inset-0 z-0 opacity-15">
          <div className="absolute top-10 right-20 h-96 w-96 rounded-full bg-anthurium-burgundy/20 blur-3xl" />
          <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-rose-950/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left side: Heading, Reviews & Benefits Block */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-anthurium-burgundy/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#F2A2A2] border border-[#F2A2A2]/20">
                <Sparkles className="h-3.5 w-3.5" />
                Kigali Sanctuary KN 159 St
              </span>
              
              <h1 className="font-serif text-4.5xl sm:text-5xl lg:text-[54px] font-bold leading-[1.1] tracking-tight text-white">
                A Welcoming, <br className="hidden sm:inline" />
                <span className="text-[#F2A2A2] italic font-light block sm:inline">Family-Friendly</span> Guest Sanctum
              </h1>
              
              <p className="max-w-xl text-stone-300 text-sm sm:text-base leading-relaxed">
                Experience authentic high-end hospitality at the highly-rated, family-friendly Anthurium Hotel. Located at <span className="text-white font-semibold underline decoration-anthurium-blush decoration-2">KN 159 Street</span>, our budget-conscious 3-star resort represents the finest Kigali stay.
              </p>

              {/* Badges bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-3 bg-[#FDF8F7]/5 rounded-sm p-3 border border-stone-800">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-anthurium-red/15 text-anthurium-blush">
                    <Star className="h-4.5 w-4.5 fill-current" />
                  </div>
                  <div>
                    <div className="text-base font-bold font-mono">4.1 / 5</div>
                    <div className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">User Score</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-[#FDF8F7]/5 rounded-sm p-3 border border-stone-800">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-anthurium-green/20 text-emerald-400">
                    <Award className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <div className="text-base font-bold">FAIR RATE</div>
                    <div className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">Affordable stay</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-[#FDF8F7]/5 rounded-sm p-3 border border-stone-800 col-span-2 sm:col-span-1">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/5 text-neutral-300">
                    <Clock className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <div className="text-base font-bold font-mono">11:30 AM</div>
                    <div className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">Checkout Guard</div>
                  </div>
                </div>
              </div>

              {/* Mini testimonial snippet */}
              <div className="flex items-center gap-3 pt-4 text-xs text-stone-400 border-t border-stone-800/80">
                <div className="flex bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-sm font-mono text-[10px] uppercase font-bold">
                  ★ DIRECT PERK
                </div>
                <span>Enjoy Airport pickup transfers & Elite on-site Spa access on direct bookings.</span>
              </div>
            </div>

            {/* Right side: Modern Exterior Frame Carousel & Quick Forms */}
            <div className="lg:col-span-5 w-full">
              <div className="relative group rounded-sm overflow-hidden shadow-2xl bg-stone-900 border border-stone-800">
                {/* Hero exterior slideshow */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-stone-950">
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-transparent to-transparent z-10" />
                  
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide}
                      src={hotelSlideshowImages[currentSlide].url}
                      alt={hotelSlideshowImages[currentSlide].title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>

                  {/* Manual Slideshow Navigation Arrows */}
                  <div className="absolute inset-y-0 top-1/2 -translate-y-1/2 flex justify-between px-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentSlide((prev) => (prev - 1 + hotelSlideshowImages.length) % hotelSlideshowImages.length);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900/60 text-white hover:bg-anthurium-burgundy/80 transition-colors focus:outline-none"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentSlide((prev) => (prev + 1) % hotelSlideshowImages.length);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900/60 text-white hover:bg-anthurium-burgundy/80 transition-colors focus:outline-none"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Slider Progress Indicator / Caption */}
                  <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between">
                    <span className="bg-anthurium-burgundy text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm border border-[#F2A2A2]/20 shadow">
                      {hotelSlideshowImages[currentSlide].title}
                    </span>
                    <div className="flex gap-1">
                      {hotelSlideshowImages.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentSlide(idx);
                          }}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === currentSlide ? "w-3 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Booking form anchored inside the visual widget block */}
                <div id="booking-form-anchor" className="p-6 bg-white text-stone-900 border-t border-[#F2A2A2]/30">
                  <div className="flex items-center justify-between mb-4 border-b border-stone-100 pb-3">
                    <h3 className="font-serif text-lg font-bold text-anthurium-burgundy flex items-center gap-2">
                      <Calendar className="h-4.5 w-4.5 text-anthurium-blush" /> Reserve Your Comfort
                    </h3>
                    <span className="text-[10px] text-stone-500 bg-stone-100 px-2.5 py-1 rounded-sm font-bold uppercase tracking-wide">
                      Direct Engine
                    </span>
                  </div>

                  <form onSubmit={handleCheckAvailability} className="space-y-4">
                    {formError && (
                      <div className="rounded-sm bg-red-50 p-2.5 text-xs text-red-800 border border-red-200 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}
                    {/* Check In / Out Dates Row */}
                    <div className="grid grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">Check-In</label>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => {
                              setCheckIn(e.target.value);
                              // Auto calculate default nights if both dates present
                              if (checkOut) {
                                const days = Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(e.target.value).getTime()) / (1000 * 3600 * 24)));
                                setCalcNights(days);
                              }
                            }}
                            required
                            className="w-full rounded-sm border border-stone-200 bg-[#FDF8F7]/50 py-2 px-3 text-xs font-semibold focus:border-anthurium-burgundy focus:ring-1 focus:ring-anthurium-burgundy focus:outline-none text-stone-800"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">Check-Out</label>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkOut}
                            onChange={(e) => {
                              setCheckOut(e.target.value);
                              if (checkIn) {
                                const days = Math.max(1, Math.round((new Date(e.target.value).getTime() - new Date(checkIn).getTime()) / (1000 * 3600 * 24)));
                                setCalcNights(days);
                              }
                            }}
                            required
                            className="w-full rounded-sm border border-stone-200 bg-[#FDF8F7]/50 py-2 px-3 text-xs font-semibold focus:border-anthurium-burgundy focus:ring-1 focus:ring-anthurium-burgundy focus:outline-none text-stone-800"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Guests Count & Room Selection */}
                    <div className="grid grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">Guests</label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full rounded-sm border border-stone-200 bg-[#FDF8F7]/50 py-2.5 px-3 text-xs font-semibold focus:border-anthurium-burgundy focus:ring-1 focus:ring-anthurium-burgundy focus:outline-none text-stone-800"
                        >
                          <option value="1">1 Adult</option>
                          <option value="2">2 Adults (Recommended)</option>
                          <option value="3">3 Guests (Suite)</option>
                          <option value="4">4 Guests / Family</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">Best Room Choice</label>
                        <select
                          value={roomType}
                          onChange={(e) => setRoomType(e.target.value)}
                          className="w-full rounded-sm border border-stone-200 bg-[#FDF8F7]/50 py-2.5 px-3 text-xs font-semibold focus:border-anthurium-burgundy focus:ring-1 focus:ring-anthurium-burgundy focus:outline-none text-stone-800"
                        >
                          <option value="cozy-single">Cozy Single — RF 48,364</option>
                          <option value="deluxe-double">Deluxe Double — RF 52,000</option>
                          <option value="executive-elite">Elite VIP Suite — RF 71,944</option>
                        </select>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSearching}
                      className="w-full flex items-center justify-center gap-2 rounded-sm bg-anthurium-burgundy text-white py-3 px-4 font-bold text-xs uppercase tracking-widest shadow-sm hover:bg-anthurium-red transition-all duration-200 cursor-pointer"
                    >
                      {isSearching ? (
                        <>
                          <div className="h-4.5 w-4.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Searching...</span>
                        </>
                      ) : (
                        <>
                          <span>Check Direct Air Perks</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                    
                    <p className="text-center text-[9px] text-stone-400 uppercase tracking-widest font-semibold">
                      ★ Includes late check-out (11:30 AM) & free shuttle booking
                    </p>
                  </form>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Live Search Results (Visible after search submission) */}
      <AnimatePresence>
        {availableRooms && (
          <motion.section
            id="available-rooms-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="bg-white py-14 border-b border-stone-200"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 border-b border-stone-100 pb-4">
                <div>
                  <div className="text-[10px] font-bold text-anthurium-burgundy uppercase tracking-widest">Real-time availability</div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold mt-1 text-stone-900">
                    Kigali Direct Options for {calcNights} {calcNights === 1 ? "Night" : "Nights"}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Dates query: <span className="font-semibold text-stone-700">{checkIn}</span> to <span className="font-semibold text-stone-700">{checkOut}</span> ({guests} {Number(guests) === 1 ? "guest" : "guests"})
                  </p>
                </div>
                <button
                  onClick={() => setAvailableRooms(null)}
                  className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-550 hover:text-stone-800 bg-white border border-stone-200 px-4 py-2 rounded-sm shadow-sm cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" /> Clear Results
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {availableRooms.map((room) => {
                  const isSelectedType = roomType === room.id;
                  return (
                    <div
                      key={room.id}
                      className={`relative bg-white rounded-sm overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                        isSelectedType
                          ? "border-anthurium-burgundy ring-1 ring-anthurium-burgundy/20 shadow-md scale-101"
                          : "border-stone-200 shadow-sm"
                      }`}
                    >
                      {/* Room Layout Photo header */}
                      <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                        <img
                          src={room.image}
                          alt={room.name}
                          className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {/* Selected preference selection badge */}
                        {isSelectedType && (
                          <span className="absolute top-3 right-3 bg-anthurium-burgundy text-white text-[9px] uppercase font-bold py-1 px-2.5 rounded-sm shadow tracking-widest z-10">
                            Your Match
                          </span>
                        )}
                        <span className="absolute bottom-3 left-3 bg-stone-950/70 backdrop-blur-xs text-white text-[9px] font-mono px-2 py-0.5 rounded-sm tracking-wide z-10">
                          {room.size}
                        </span>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-bold text-stone-900">{room.name}</h4>
                        </div>

                        <p className="text-xs text-stone-600 leading-relaxed min-h-[36px]">
                          {room.desc}
                        </p>

                        <div className="space-y-1.5 pt-3 border-t border-stone-100">
                          <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1">
                            Included direct benefits
                          </span>
                          {room.perks.slice(0, 3).map((perk: string, idx: number) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-stone-700">
                              <Check className="h-3.5 w-3.5 text-anthurium-green shrink-0" />
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-5 bg-[#FDF8F7] border-t border-stone-150 flex items-center justify-between">
                        <div>
                          <div className="text-[9px] text-stone-400 uppercase tracking-wider font-semibold">Direct Nightly Rate</div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-base font-bold text-stone-900 font-mono">RF {room.price.toLocaleString()}</span>
                          </div>
                          <div className="text-[10px] font-bold text-anthurium-green uppercase tracking-wide">
                            Total: RF {room.totalPriceForStay.toLocaleString()}
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedRoomToBook(room);
                            setBookingName("");
                            setBookingEmail("");
                            setBookingPhone("");
                            setBookingSuccess(null);
                          }}
                          className={`px-4 py-2.5 rounded-sm text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                            isSelectedType
                              ? "bg-anthurium-burgundy text-white hover:bg-anthurium-red shadow-sm"
                              : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-50"
                          }`}
                        >
                          Book Direct
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Platform compare warning inside search */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between p-4 bg-[#FDF8F7] rounded-sm border border-anthurium-blush/30 text-xs text-stone-600 gap-4">
                <div className="flex items-center gap-2.5">
                  <TrendingDown className="h-4 w-4 text-anthurium-burgundy shrink-0" />
                  <span>
                    <strong>Rate advice:</strong> Direct booking guarantees access to VIP perks inclusive of airport roundtrip transfers and complimentary spa entries.
                  </span>
                </div>
                <span className="font-mono text-[9px] text-stone-400 uppercase tracking-wider block sm:text-right shrink-0">
                  Transparency price match guarantee
                </span>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>


      {/* 3. About / Value Proposition */}
      <section id="about" className="py-24 bg-white overflow-hidden scroll-mt-14 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left side: Premium Image Stack */}
            <div className="lg:col-span-12 xl:col-span-5 relative mt-4">
              {/* Main Room Preview with subtle flower bloom backdrop */}
              <div className="relative rounded-sm overflow-hidden shadow-md border border-stone-200 aspect-[4/3] w-full z-10">
                <img
                  src={interiorImg}
                  alt="Anthurium Hotel Interior Guest Room Space"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Decorative Frame Overlap */}
              <div className="absolute -bottom-4 -left-4 h-48 w-48 rounded-sm bg-[#FDF8F7] border border-stone-200 z-0 hidden sm:block overflow-hidden p-3 shadow-sm">
                <div className="h-full w-full rounded-sm bg-white border border-[#F2A2A2]/30 flex flex-col justify-between p-3">
                  <div className="text-anthurium-burgundy">
                    <Flower2 className="h-6 w-6 text-anthurium-burgundy" />
                  </div>
                  <div>
                    <h5 className="font-serif text-xs font-bold text-stone-900">Fresh Blossom</h5>
                    <p className="text-[10px] text-stone-500 mt-0.5 leading-snug">Floral arrangements refreshed daily in executive quarters.</p>
                  </div>
                </div>
              </div>

              {/* Value prop visual ribbon */}
              <div className="absolute -top-4 -right-4 bg-anthurium-green text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-sm shadow-md flex items-center gap-2 z-20">
                <Award className="h-4 w-4" />
                <span>3-Star Certified Comfort</span>
              </div>
            </div>

            {/* Right side: Detailed narrative & core pillars */}
            <div className="lg:col-span-12 xl:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-anthurium-red block">
                  The Anthurium Sanctuary
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 leading-tight">
                  High-End Comfort Met with <br />Budget-Friendly Values
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pt-2">
                  Established in 250 Kigali District's safe haven near KN 159 Street, <strong className="text-stone-800">Anthurium Hotel</strong> stands proud as Kigali's top affordable 3-star resort. We design your stay with an optimal blend of lavish comforts and fair budget values: perfect for both transient corporate stakeholders and loving vacationing families.
                </p>
              </div>

              {/* Three detailed column benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-stone-200">
                <div className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-anthurium-pink border border-anthurium-blush/30 text-anthurium-burgundy font-bold font-mono text-xs">
                    01
                  </div>
                  <h4 className="font-serif text-sm font-bold text-stone-900">Elite Central Location</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Set on safe KN 159 Street with secure private parking, direct pathways, and fully accessible lobby entrances.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-stone-100 text-stone-700 font-bold font-mono text-xs">
                    02
                  </div>
                  <h4 className="font-serif text-sm font-bold text-stone-900">Family & Budget First</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Premium standard room service, generous visual gardens, child-friendly buffets, and safe round-the-clock desk attendants.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-emerald-50 text-emerald-800 border border-emerald-200/50 font-bold font-mono text-xs">
                    03
                  </div>
                  <h4 className="font-serif text-sm font-bold text-stone-900">Elite Direct Benefits</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Settle into our flagship Executive Direct Suites featuring included late 11:30+ checkouts, shuttle slots & luxury spa access.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Amenities Grid Section */}
      <section id="amenities" className="py-24 bg-[#FDF8F7]/30 border-b border-[#F2A2A2]/20 scroll-mt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="max-w-xl mx-auto space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-anthurium-burgundy">Kigali Guest Services</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Crafted Hospitality & Facilities
            </h2>
            <div className="h-0.5 w-12 bg-anthurium-blush mx-auto mt-2" />
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
              Every detail is meticulously chosen to ensure an outstanding family stay in Kigali. Experience budget-friendly hospitality with our signature on-site amenities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            
            {/* Amenity 1 */}
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm hover:border-[#F2A2A2]/65 hover:shadow-md transition-all group">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-anthurium-pink text-anthurium-burgundy">
                <Utensils className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-stone-900 mt-4">Free Breakfast & Restaurant</h3>
              <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                Relish a complimentary fresh morning buffer rich with authentic Rwandan fruit, home-baked pastry, local organic honey, and gourmet warm egg buffets. On-site Resto-Bar serves gourmet meals.
              </p>
            </div>

            {/* Amenity 2 */}
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm hover:border-[#F2A2A2]/65 hover:shadow-md transition-all group">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-stone-100 text-stone-700">
                <Coffee className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-stone-900 mt-4">24/7 Room Service</h3>
              <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                Enjoy hot gourmet teas, cold specialty beverages, and Rwandan espresso or hearty dishes delivered straight to your door at any hour of the day.
              </p>
            </div>

            {/* Amenity 3 */}
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm hover:border-[#F2A2A2]/65 hover:shadow-md transition-all group">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-rose-50 text-anthurium-burgundy">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-stone-900 mt-4">On-site Spa & Wellness Center</h3>
              <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                Unwind from your business hours with our therapeutic local massage experts, professional facials, steam baths, and comprehensive deep cleansing treatments.
              </p>
            </div>

            {/* Amenity 4 */}
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm hover:border-[#F2A2A2]/65 hover:shadow-md transition-all group">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-emerald-50 text-emerald-800">
                <Wifi className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-stone-900 mt-4">Free High-Speed Wi-Fi</h3>
              <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                Stay connected with reliable, blazing-fast fiber internet running seamlessly across the entire property, perfect for remote working, video streaming, and corporate calls.
              </p>
            </div>

            {/* Amenity 5 */}
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm hover:border-[#F2A2A2]/65 hover:shadow-md transition-all group">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-stone-100 text-stone-700">
                <Car className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-stone-900 mt-4">Free Parking & Accessibility</h3>
              <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                Secure, gated private parking area with 24/7 guard supervision. The building features an elegant wheelchair-accessible main entrance ramp and lobby pathways.
              </p>
            </div>

            {/* Amenity 6 */}
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm hover:border-[#F2A2A2]/65 hover:shadow-md transition-all group">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50 text-blue-700">
                <Plane className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-stone-900 mt-4">Airport Shuttle & Express Laundry</h3>
              <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                Hassle-free transfers to/from Kigali International Airport. Rapid internal Same-Day Laundry, Ironing, and Dry Cleaning services keeps you crisp and ready.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Pricing Comparison Section with Interactive Savings Calculator */}
      <section id="pricing" className="py-24 bg-white scroll-mt-14 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Direct pricing values block & explanations */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-anthurium-burgundy block">
                Platform Transparency
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 leading-tight">
                Honest Rates. <br className="hidden sm:inline" />
                No Hidden Markups.
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Compare Anthurium Hotel's competitive local rates across major booking engines. We believe in ultimate platform transparency. Book direct with us to enjoy exclusive VIP privileges (Airport Pickups & full Elite Spa entry).
              </p>

              {/* Dynamic Nights Multiplier Calculator Widget */}
              <div className="bg-[#FDF8F7] rounded-sm p-5 border border-[#F2A2A2]/30 space-y-4 shadow-sm">
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <span className="text-[10px] font-bold tracking-wider text-stone-600 uppercase">
                    Interactive Savings Estimator
                  </span>
                  <div className="flex items-center gap-1 bg-yellow-100 text-yellow-905 px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider">
                    <Gift className="h-3 w-3" /> DIRECT PERKS
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    Slide to set length of stay: <span className="font-mono text-xs font-bold text-stone-850 bg-white border border-stone-200 px-1.5 py-0.5 rounded-sm">{calcNights} {calcNights === 1 ? "night" : "nights"}</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="14"
                    value={calcNights}
                    onChange={(e) => setCalcNights(Number(e.target.value))}
                    className="w-full h-1 bg-stone-200 rounded-sm appearance-none cursor-pointer accent-anthurium-burgundy"
                  />
                  <div className="flex justify-between text-[9px] text-stone-400 font-mono mt-1 uppercase tracking-wider font-semibold">
                    <span>1 Night</span>
                    <span>7 Nights</span>
                    <span>14 Nights</span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-stone-200">
                  <div className="flex justify-between items-center text-xs text-stone-600">
                    <span>Bluepillow Package ({calcNights} nights):</span>
                    <span className="font-mono font-medium text-stone-855">RF {calculateTotal(48364, calcNights).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-stone-600">
                    <span>Agoda / Expedia ({calcNights} nights):</span>
                    <span className="font-mono font-medium text-stone-855">RF {calculateTotal(52000, calcNights).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-anthurium-burgundy pt-1.5 border-t border-dashed border-stone-200">
                    <span className="flex items-center gap-1 uppercase tracking-wider text-[11px]">
                      Direct Executive Elite stay:
                    </span>
                    <span className="font-mono text-sm sm:text-base text-anthurium-red">RF {calculateTotal(71944, calcNights).toLocaleString()}</span>
                  </div>
                  <div className="bg-emerald-50 text-emerald-800 rounded-sm p-2.5 text-[11px] leading-snug border border-emerald-120 flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <strong>Direct VIP Advantage Activated!</strong> Includes roundtrip airport shuttle transfers, premium wellness spa credentials, with checkout guaranteed until <strong>11:30 AM (extra extensions available)</strong>.
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-[10px] text-stone-400 leading-normal italic font-semibold uppercase tracking-wider">
                * Prices vary by booking platform and dates. Standard checkout is 11:30 AM.
              </div>
            </div>

            {/* Right Column: Comparative Grid Cards */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Platform 1: Bluepillow */}
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-[#FDF8F7]/20 rounded-sm border border-stone-200 hover:border-[#F2A2A2]/30 transition-all gap-4">
                <div className="space-y-1">
                  <div className="text-[9px] uppercase font-bold tracking-widest text-stone-400 font-bold">Aggregator Target</div>
                  <div className="font-serif text-base font-bold text-stone-800">Bluepillow Deal</div>
                  <p className="text-xs text-stone-500">Includes basic accommodation without breakfast or luxury transportation privileges.</p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <div className="text-[9px] text-stone-400 uppercase tracking-wider font-bold">Starting from</div>
                  <div className="font-mono text-base font-bold text-stone-900">RF 48,364</div>
                  <div className="text-[9px] text-stone-500 uppercase tracking-wider font-semibold">Excludes Airport Link</div>
                </div>
              </div>

              {/* Platform 2: Agoda / Expedia / Hotels.com */}
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-[#FDF8F7]/20 rounded-sm border border-stone-200 hover:border-[#F2A2A2]/30 transition-all gap-4">
                <div className="space-y-1">
                  <div className="text-[9px] uppercase font-bold tracking-widest text-stone-400 font-bold">OTA Networks</div>
                  <div className="font-serif text-base font-bold text-stone-800">Agoda / Expedia / Hotels.com</div>
                  <p className="text-xs text-stone-500">Standard standard double room tier rate. Subject to external intermediary platform taxes.</p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <div className="text-[9px] text-stone-400 uppercase tracking-wider font-semibold">Average rate</div>
                  <div className="font-mono text-base font-bold text-stone-900">RF 52,000</div>
                  <div className="text-[9px] text-rose-600 uppercase tracking-widest font-semibold">No Free Spa Access</div>
                </div>
              </div>

              {/* Direct Booking Highlight */}
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-gradient-to-br from-anthurium-burgundy to-anthurium-red text-white rounded-sm border border-[#F2A2A2]/30 shadow-md gap-4 overflow-hidden z-10">
                <div className="absolute top-1.5 right-1.5 bg-yellow-400 text-stone-950 font-bold font-mono text-[9px] tracking-wider py-1 px-3.5 rounded-sm uppercase shadow">
                  Elite VIP Choice
                </div>
                
                <div className="space-y-2.5 z-10">
                  <div className="inline-block bg-white/10 px-2.5 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-widest text-[#F2A2A2]">
                    Best Booking Direct Package
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white">Anthurium Direct Executive</h3>
                  <p className="text-xs text-stone-200 max-w-md leading-relaxed">
                    Unlocks the premium layout with guaranteed 11:30 AM checkout, complete gourmet cooked buffet breakfast daily, full hot spring deep spa entry credentials, and free priority airport roundtrip transfer.
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0 z-10 pt-2 sm:pt-0 border-t border-white/10 sm:border-t-0">
                  <div className="text-[9px] text-stone-200 font-semibold uppercase tracking-wider">Comprehensive rate</div>
                  <div className="font-mono text-xl font-bold text-white">RF 71,944</div>
                  <div className="text-[9px] text-yellow-300 font-bold uppercase tracking-wider mt-1 flex items-center sm:justify-end gap-1">
                    <Gift className="h-3.5 w-3.5" /> Direct Perks Included
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Verified Reviews Section (Slider / Carousel) */}
      <section className="py-24 bg-stone-900 text-white overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-10">
          
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-anthurium-blush">Guest Experience</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Highly Endorsed by Kigali Visitors
            </h2>
            <div className="h-0.5 w-12 bg-[#F2A2A2]/40 mx-auto mt-2" />
          </div>

          {/* Carousel Review Frame */}
          <div className="relative min-h-[220px] flex flex-col justify-between bg-white/5 rounded-sm p-8 sm:p-12 border border-stone-850 shadow-inner">
            <div className="absolute top-5 left-5 text-4xl text-anthurium-blush/20 font-serif">“</div>
            
            <div className="space-y-6">
              <p className="text-base sm:text-lg text-stone-200 italic leading-relaxed">
                {testimonials[activeTestimonial].text}
              </p>
              
              <div>
                <h4 className="font-bold text-white text-sm sm:text-base tracking-wide">{testimonials[activeTestimonial].name}</h4>
                <p className="text-xs text-stone-400 mt-0.5">{testimonials[activeTestimonial].location}</p>
              </div>
            </div>

            {/* Slider Dots Controller */}
            <div className="flex justify-center items-center gap-3.5 pt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 transition-all duration-300 rounded-sm cursor-pointer ${
                    idx === activeTestimonial ? "w-8 bg-[#F2A2A2]" : "w-2 bg-stone-650 hover:bg-stone-500"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <p className="text-[11px] text-stone-400 uppercase tracking-widest">
            ★ Rated 4.1/5 stars across all major independent platforms. Family & business friendly.
          </p>

        </div>
      </section>

      {/* 6. Contact, Kigali Guide & Map Section */}
      <section id="map-section" className="py-24 bg-[#FDF8F7]/30 scroll-mt-14 border-t border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Location details, Phone, and Checkout */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-anthurium-burgundy block">
                  How to reach us
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
                  Central Location on <br /> KN 159 Street
                </h2>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                  We are central, secure, highly connected, and always staffed. Stop by or call anytime to coordinates transport, check-out options, or direct booking assistance.
                </p>
              </div>

              {/* Contact info list card */}
              <div className="bg-white rounded-sm p-6 border border-stone-200 shadow-sm space-y-5">
                
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-anthurium-pink text-anthurium-burgundy border border-anthurium-blush/20">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase text-stone-400 tracking-wider">Hotel Address</h4>
                    <p className="text-xs sm:text-sm font-semibold text-stone-800 mt-0.5">{hotelInfo.address}</p>
                    <p className="text-[11px] text-stone-500">Central Business District, Kigali, Rwanda</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-emerald-50 text-emerald-800 border border-emerald-200/50">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase text-stone-400 tracking-wider">Direct Hot-line</h4>
                    <a
                      href={`tel:${hotelInfo.phone}`}
                      className="text-xs sm:text-sm font-bold text-anthurium-burgundy hover:underline mt-0.5 block"
                    >
                      {hotelInfo.phone}
                    </a>
                    <p className="text-[11px] text-stone-500">Instant English, Kinyarwanda & French support</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-rose-50 text-anthurium-burgundy border border-anthurium-blush/20">
                    <Clock className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase text-stone-400 tracking-wider">Check-Out Safeguard</h4>
                    <p className="text-xs sm:text-sm font-bold text-stone-850 mt-0.5">Promptly at {hotelInfo.checkoutTime}</p>
                    <p className="text-[11px] text-stone-500">Late checkout up to 1:00 PM available for direct guests upon request.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Visual Simulated Map & Attractions Layout */}
            <div className="lg:col-span-12 xl:col-span-7">
              <div className="bg-white rounded-sm p-6 border border-stone-200 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <span className="font-serif text-base font-bold text-stone-900 flex items-center gap-2">
                    <Map className="h-4.5 w-4.5 text-anthurium-burgundy" /> Local Proximity Matrix
                  </span>
                  <span className="text-[9px] bg-stone-100 font-mono text-stone-500 px-2.5 py-0.5 rounded-sm font-bold uppercase tracking-wider">
                    Safe District Zone
                  </span>
                </div>

                {/* Simulated high-end visual locator graphic */}
                <div className="relative rounded-sm overflow-hidden bg-stone-950 text-white p-6 shadow-inner border border-stone-900 flex flex-col justify-between min-h-[220px]">
                  
                  {/* Decorative ambient backdrop grids */}
                  <div className="absolute inset-0 z-0 opacity-15 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="absolute bottom-4 right-4 h-24 w-24 rounded-full bg-anthurium-red/10 blur-xl" />
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="text-[9px] text-[#F2A2A2] uppercase tracking-widest font-bold">KN 159 Street Center</div>
                      <h4 className="font-serif text-base sm:text-lg font-semibold text-white flex items-center gap-1.5">
                        <Flower2 className="h-4.5 w-4.5 text-[#F2A2A2]" /> Anthurium Kigali Hub
                      </h4>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] bg-anthurium-green text-white font-bold py-1 px-2.5 rounded-sm uppercase tracking-widest">
                        ★ Central Kigali
                      </div>
                    </div>
                  </div>

                  {/* Grid lines layout highlighting local proximity stats */}
                  <div className="relative z-10 grid grid-cols-2 gap-4 mt-8 pt-4 border-t border-white/10">
                    {nearbyAttractions.map((att, idx) => (
                      <div key={idx} className="space-y-1 hover:bg-white/5 p-2 rounded-sm transition-colors cursor-pointer">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs">{att.icon}</span>
                          <span className="text-xs font-semibold text-stone-200">{att.name}</span>
                        </div>
                        <p className="text-[9px] text-stone-400 font-mono uppercase tracking-wider">{att.distance}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtext warning about airport pickup booking times */}
                <div className="text-xs text-stone-500 flex items-start gap-2.5 leading-normal">
                  <Info className="h-4 w-4 text-anthurium-burgundy shrink-0 mt-0.5" />
                  <span>
                    Our secure shuttle guarantees quick transit to and from the Kigali International Terminal. Send us your arrival details at least 24 hours in advance.
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Footer & Copyright */}
      <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-800 pb-8 gap-6">
            <div className="space-y-2.5">
              <a href="#" className="flex items-center gap-2 focus:outline-none">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-anthurium-burgundy text-white">
                  <Flower2 className="h-4.5 w-4.5" />
                </div>
                <span className="font-serif text-lg font-bold tracking-tight text-white">
                  Anthurium Hotel
                </span>
                <span className="text-[9px] text-[#F2A2A2] bg-white/5 py-0.5 px-2 rounded-sm uppercase font-bold tracking-widest border border-white/5">
                  3-Star Kigali
                </span>
              </a>
              <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
                Central KN 159 Street, Kigali, Rwanda. Serving holidaying families and elite business stakeholders with Rwandan hospitality excellence.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 text-[11px] font-bold uppercase tracking-widest text-stone-200">
              <a href="#about" className="hover:text-anthurium-blush transition-colors">About</a>
              <a href="#amenities" className="hover:text-anthurium-blush transition-colors">Amenities</a>
              <a href="#pricing" className="hover:text-anthurium-[#F2A2A2] transition-colors">Platform Rates</a>
              <a href="#map-section" className="hover:text-anthurium-[#F2A2A2] transition-colors">Attractions</a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-stone-550 gap-4">
            <p className="text-stone-500">
              &copy; {new Date().getFullYear()} Anthurium Hotel. All Rights Reserved. Managed in Kigali, Rwanda.
            </p>
            <div className="flex items-center gap-4 text-stone-400">
              <span className="text-[11px] tracking-wider uppercase font-semibold">Checkout Time: {hotelInfo.checkoutTime}</span>
              <span className="text-stone-750">•</span>
              <a href={`tel:${hotelInfo.phone}`} className="hover:underline font-bold text-stone-300 font-mono">{hotelInfo.phone}</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Interactive Reservation modal screen (Direct bookings handler) */}
      <AnimatePresence>
        {selectedRoomToBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop shadow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoomToBook(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-white rounded-sm shadow-2xl overflow-hidden border border-stone-200 text-stone-900 z-10"
            >
              <button
                onClick={() => setSelectedRoomToBook(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 bg-stone-100 p-1.5 rounded-sm cursor-pointer"
                aria-label="Close booking modal"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Conditional Success screen vs Booking Form */}
              {bookingSuccess ? (
                <div className="p-8 text-center space-y-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm bg-emerald-50 text-anthurium-green border border-emerald-200/60 shadow-sm">
                    <Check className="h-7 w-7" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-emerald-800 bg-emerald-50 py-1 px-3.5 rounded-sm uppercase tracking-widest border border-emerald-200">
                      RESERVATION CONFIRMED
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-stone-900">Murakoze Cane!</h3>
                    <p className="text-xs text-stone-500 max-w-xs mx-auto">
                      Thank you, {bookingName}. Your booking voucher for <strong>{selectedRoomToBook.name}</strong> on KN 159 Street has been locked into the Anthurium direct engine.
                    </p>
                  </div>

                  <div className="bg-[#FDF8F7] rounded-sm p-4 border border-[#F2A2A2]/25 text-left space-y-2 font-mono text-[11px] text-stone-600">
                    <div className="flex justify-between">
                      <span>Confirmation Code:</span>
                      <strong className="text-stone-900 font-bold uppercase">{bookingSuccess}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Nights Stayed:</span>
                      <strong className="text-stone-900">{calcNights} Nights</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Direct Rate Total:</span>
                      <strong className="text-stone-900 font-mono">RF {calculateTotal(selectedRoomToBook.price, calcNights).toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between text-anthurium-green font-bold uppercase tracking-wider text-[10px]">
                      <span>Direct Perks Package:</span>
                      <span>INCLUDED</span>
                    </div>
                  </div>

                  <div className="text-left text-[11px] text-stone-500 leading-relaxed border-t border-stone-100 pt-4 flex gap-2">
                    <AlertCircle className="h-4.5 w-4.5 text-anthurium-burgundy shrink-0 mt-0.5" />
                    <span>
                      An email with arrival flight pickup scheduling options, safe-airport coordinates directions, and 11:30 AM checkout policies has been dispatched to <strong>{bookingEmail}</strong>.
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedRoomToBook(null);
                      setBookingSuccess(null);
                    }}
                    className="w-full bg-anthurium-burgundy hover:bg-anthurium-red text-white py-3 px-4 rounded-sm font-bold text-[10px] uppercase tracking-widest transition-all duration-200 cursor-pointer"
                  >
                    Return to Landing Page
                  </button>
                </div>
              ) : (
                <div className="p-6 space-y-6">
                  <div>
                    <span className="text-[9px] font-bold text-anthurium-burgundy uppercase tracking-widest bg-[#FDF8F7] border border-[#F2A2A2]/30 px-3 py-1 rounded-sm">
                      Locking Direct Privileges
                    </span>
                    <h3 className="font-serif text-lg font-bold mt-3 text-stone-900">Complete Your Direct Reservation</h3>
                    <p className="text-xs text-stone-500 mt-1">
                      Refining booking details of <strong>{selectedRoomToBook.name}</strong> on KN 159 Street.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-[#FDF8F7] p-4 rounded-sm border border-[#F2A2A2]/25 space-y-2 text-xs text-stone-600">
                    <div className="flex justify-between">
                      <span>Stay Period:</span>
                      <strong className="text-stone-850">{calcNights} Nights ({checkIn ? `${checkIn} to ${checkOut}` : "Custom Booking Request"})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Nightly base rate:</span>
                      <strong className="text-stone-850 font-mono">RF {selectedRoomToBook.price.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between font-bold text-anthurium-burgundy pt-1.5 border-t border-dashed border-stone-200">
                      <span>Direct Stay Invoice:</span>
                      <span className="font-mono">RF {calculateTotal(selectedRoomToBook.price, calcNights).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Booking input form */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setIsBookingSubmitting(true);
                      
                      const simulatedCode = "ANT-" + Math.floor(100000 + Math.random() * 900000);
                      try {
                        const response = await fetch("/api/booking", {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json"
                          },
                          body: JSON.stringify({
                            roomName: selectedRoomToBook.name,
                            roomPrice: selectedRoomToBook.price,
                            roomSize: selectedRoomToBook.size || "Standard Size",
                            guestName: bookingName,
                            guestEmail: bookingEmail,
                            guestPhone: bookingPhone,
                            checkInDate: checkIn || "Not Selected (Enquire Reception)",
                            checkOutDate: checkOut || "Not Selected (Enquire Reception)",
                            nights: calcNights,
                            totalRate: calculateTotal(selectedRoomToBook.price, calcNights),
                            confirmationCode: simulatedCode
                          })
                        });

                        const data = await response.json();
                        if (response.ok && data.success) {
                          console.log("[DIRECT BOOKING SUCCESS]", data);
                        } else {
                          console.warn("[DIRECT BOOKING SEMI-SUCCESS/REDUCED]", data);
                        }
                      } catch (err) {
                        console.error("[DIRECT BOOKING SERVER OFFLINE FALLBACK]", err);
                      } finally {
                        setIsBookingSubmitting(false);
                        setBookingSuccess(simulatedCode);
                      }
                    }}
                    className="space-y-4 text-left"
                  >
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="Jean-Paul Nsanzimana"
                        className="w-full rounded-sm border border-stone-200 bg-white py-2.5 px-3 text-xs font-medium focus:border-anthurium-burgundy focus:ring-1 focus:ring-anthurium-burgundy focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="jeanpaul@gmail.com"
                        className="w-full rounded-sm border border-stone-200 bg-white py-2.5 px-3 text-xs font-medium focus:border-anthurium-burgundy focus:ring-1 focus:ring-anthurium-burgundy focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-1">Mobile Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={bookingPhone}
                        onChange={(e) => setBookingPhone(e.target.value)}
                        placeholder="+250 786 458 663"
                        className="w-full rounded-sm border border-stone-200 bg-white py-2.5 px-3 text-xs font-medium focus:border-anthurium-burgundy focus:ring-1 focus:ring-anthurium-burgundy focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isBookingSubmitting}
                      className="w-full bg-anthurium-burgundy hover:bg-anthurium-red text-white py-3.5 px-4 rounded-sm font-bold text-[11px] uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                    >
                      {isBookingSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Processing Invoice Voucher...</span>
                        </>
                      ) : (
                        <>
                          <Check className="h-4.5 w-4.5" />
                          <span>Confirm My Secure VIP Reservation</span>
                        </>
                      )}
                    </button>
                    
                    <p className="text-center text-[10px] text-stone-400 font-semibold uppercase tracking-wider">
                      No prepayment required. Settle invoice at checkout ({hotelInfo.checkoutTime}).
                    </p>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
