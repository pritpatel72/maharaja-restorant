"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Utensils, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  Check, 
  Menu as MenuIcon, 
  X, 
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Send,
  MessageSquare,
  Sparkles,
  ThumbsUp,
  Heart,
  ChevronRight,
  ShieldCheck,
  CheckCircle,
  Quote,
  Instagram,
  Facebook,
  Twitter,
  Users,
  Zap,
  Leaf
} from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  tag?: string;
  isPopular?: boolean;
}

interface MenuData {
  [key: string]: MenuItem[];
}

interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  time: string;
  content: string;
  likes: number;
  isNew?: boolean;
}

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "food" | "interior" | "staff" | "moments";
  title: string;
  spanClass?: string;
}

export default function Home() {
  // Mobile menu navbar toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Menu category filter state
  const [activeCategory, setActiveCategory] = useState("thali");

  // Gallery category filter state
  const [activeGalleryFilter, setActiveGalleryFilter] = useState("all");

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Review states
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "rev-1",
      author: "Verified Visitor",
      role: "Local Guide",
      rating: 5,
      time: "2 months ago",
      content: "Good food and clean tables. Staff service is excellent. Around ₹150 per person.",
      likes: 12
    },
    {
      id: "rev-2",
      author: "Sonal Davada",
      role: "Regular Guest",
      rating: 5,
      time: "a month ago",
      content: "Paneer Angara was perfectly balanced and delicious. Great quality at an affordable price.",
      likes: 8
    },
    {
      id: "rev-3",
      author: "Ishika Patel",
      role: "Local Guide",
      rating: 5,
      time: "3 months ago",
      content: "Great location, affordable, tasty food, with generous portions. It feels like a home-cooked meal.",
      likes: 15
    }
  ]);
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSubmitSuccess, setReviewSubmitSuccess] = useState(false);

  // Booking states
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [bookingGuests, setBookingGuests] = useState("2");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

  // Auto close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuCategories = [
    { id: "thali", name: "Thalis" },
    { id: "mains", name: "Punjabi & Mains" },
    { id: "south_indian", name: "South Indian" },
    { id: "chinese_fast_food", name: "Chinese & Fast Food" },
    { id: "breads", name: "Breads & Rice" },
    { id: "beverages", name: "Beverages & Desserts" }
  ];

  const menuItems: MenuData = {
    thali: [
      { id: "t-1", name: "Veg Thali", price: 150, description: "Our famous unlimited-style home-cooked Gujarati thali featuring Paneer Sabji, seasonal Veg Sabji, Dal Fry, Jeera Rice, 4 soft Butter Rotis, Sweet, Papad, and Masala Chaas.", tag: "Visitor Favorite", isPopular: true },
      { id: "t-2", name: "Executive Mini Thali", price: 110, description: "A compact meal with Paneer Sabji, Dry Veg Sabji, 3 Chapatis, Jeera Rice, and Dal. Perfect for a quick lunch.", tag: "Pocket Friendly" }
    ],
    mains: [
      { id: "m-1", name: "Paneer Angara", price: 140, description: "Succulent paneer cubes cooked in a smoky, spicy red gravy with traditional charcoal dum flavor.", tag: "Must Try", isPopular: true },
      { id: "m-2", name: "Kaju Butter Masala", price: 160, description: "Roasted cashew nuts simmered in a rich tomato-onion gravy finished with cream.", tag: "Chef Special" },
      { id: "m-3", name: "Dhaba Style Dal Tadka", price: 90, description: "Yellow lentils cooked to perfection and tempered with cumin, garlic, and red chilies." },
      { id: "m-4", name: "Spicy Veg Kolhapuri", price: 120, description: "Assorted fresh vegetables cooked in a spicy, fiery coconut-based gravy from Kolhapur." }
    ],
    south_indian: [
      { id: "s-1", name: "Crispy Masala Dosa", price: 100, description: "Crispy rice crepe filled with spiced potato mash, served with sambar and fresh coconut chutney.", tag: "Homely & Crisp", isPopular: true },
      { id: "s-2", name: "Mysore Masala Dosa", price: 110, description: "Dosa spread with spicy garlic red chutney and loaded with butter and potato stuffing." },
      { id: "s-3", name: "Steaming Idli Sambar (2 Pcs)", price: 60, description: "Soft steamed rice cakes served with piping hot sambar and fresh coconut chutney." },
      { id: "s-4", name: "Medu Vada (2 Pcs)", price: 75, description: "Crispy deep-fried savory lentil donuts served with sambar and coconut chutney." }
    ],
    chinese_fast_food: [
      { id: "f-1", name: "Chinese Bhel", price: 80, description: "Crunchy fried noodles tossed with colorful vegetables, tangy schezwan sauce, and fresh coriander.", tag: "Best Seller", isPopular: true },
      { id: "f-2", name: "Triple Rice", price: 130, description: "A hearty combination of schezwan fried rice, Hakka noodles, and a rich vegetable Manchurian gravy.", tag: "Highly Recommended" },
      { id: "f-3", name: "Veg Manchurian Dry", price: 100, description: "Deep-fried vegetable balls tossed in a tangy, spicy soy-garlic sauce." },
      { id: "f-4", name: "Cheese Butter Pav Bhaji", price: 90, description: "Thick vegetable curry cooked in butter, topped with cheese, served with soft toasted butter buns.", tag: "Fast Food Special" },
      { id: "f-5", name: "Special Veg Hakka Noodles", price: 80, description: "Stir-fried noodles tossed with fresh garden vegetables and authentic Chinese sauces." }
    ],
    breads: [
      { id: "b-1", name: "Butter Chapati / Roti", price: 15, description: "Soft, freshly rolled whole wheat chapati brushed with pure butter." },
      { id: "b-2", name: "Jeera Rice", price: 70, description: "Steamed basmati rice tempered with cumin seeds and fresh ghee." },
      { id: "b-3", name: "Roasted Masala Papad", price: 25, description: "Crispy papad topped with finely chopped onions, tomatoes, coriander, and chat masala." }
    ],
    beverages: [
      { id: "d-1", name: "Masala Chaas", price: 20, description: "Refreshing, chilled buttermilk blended with roasted cumin, mint, and black salt.", tag: "Cooling" },
      { id: "d-2", name: "Sweet Mango Lassi", price: 40, description: "Thick, creamy yogurt drink blended with sweet Alphonso mango pulp." },
      { id: "d-3", name: "Hot Gulab Jamun (2 Pcs)", price: 30, description: "Soft, melt-in-the-mouth golden dumplings soaked in warm rose cardamom syrup.", tag: "Sweet Treat" }
    ]
  };

  const galleryItems: GalleryItem[] = [
    { id: "g-1", src: "/gallery_rice.png", alt: "Aromatic Jeera Rice", category: "food", title: "Basmati Jeera Rice" },
    { id: "g-2", src: "/gallery_tables.png", alt: "Cozy dining tables setup", category: "interior", title: "Dining Room" },
    { id: "g-3", src: "/gallery_chef.png", alt: "Chef final garnishing touches", category: "staff", title: "Chef at Work", spanClass: "md:row-span-2 md:col-start-3 md:col-end-4 h-full" },
    { id: "g-4", src: "/south_indian.png", alt: "Golden crispy Dosa", category: "food", title: "South Indian Dosa" },
    { id: "g-5", src: "/gallery_curry.png", alt: "Sizzling hot Curry", category: "food", title: "Punjabi Curry" },
    { id: "g-6", src: "/about_kitchen.png", alt: "Hygienic open kitchen", category: "interior", title: "Hygienic Prep" },
    { id: "g-7", src: "/gallery_storefront.png", alt: "Maharaja exterior at night", category: "interior", title: "Valsad Storefront" }
  ];

  // Cart operations
  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((cartItem) => cartItem.item.id === item.id);
      if (existing) {
        return prevCart.map((cartItem) =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (itemId: string, amount: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((cartItem) => {
          if (cartItem.item.id === itemId) {
            const newQty = cartItem.quantity + amount;
            return { ...cartItem, quantity: newQty };
          }
          return cartItem;
        })
        .filter((cartItem) => cartItem.quantity > 0);
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((cartItem) => cartItem.item.id !== itemId));
  };

  // Cart Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const cgst = Math.round(subtotal * 0.025);
  const sgst = Math.round(subtotal * 0.025);
  const grandTotal = subtotal + cgst + sgst;

  // Checkout Link Generation (WhatsApp)
  const getWhatsAppLink = () => {
    const number = "918200799807";
    let text = `*Order from Maharaja Restaurant Website*\n`;
    text += `------------------------------------\n`;
    cart.forEach((cartItem) => {
      text += `• ${cartItem.quantity} x ${cartItem.item.name} (₹${cartItem.item.price * cartItem.quantity})\n`;
    });
    text += `------------------------------------\n`;
    text += `*Subtotal:* ₹${subtotal}\n`;
    text += `*GST (5%):* ₹${cgst + sgst}\n`;
    text += `*Grand Total:* *₹${grandTotal}*\n\n`;
    text += `*Preferred Method:* (Please check one)\n[ ] Dine-in / Table Reservation\n[ ] Kerbside Pickup\n[ ] Delivery\n\n`;
    text += `*Name:* \n`;
    text += `*Delivery Address (if applicable):* \n`;
    
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  };

  // Review Operations
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewText.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: newReviewAuthor,
      role: "Verified Visitor",
      rating: newReviewRating,
      time: "Just Now",
      content: newReviewText,
      likes: 0,
      isNew: true
    };

    setReviews([newReview, ...reviews]);
    setNewReviewAuthor("");
    setNewReviewText("");
    setNewReviewRating(5);
    setReviewSubmitSuccess(true);
    setTimeout(() => setReviewSubmitSuccess(false), 4000);
  };

  const handleLikeReview = (id: string) => {
    setReviews((prevReviews) =>
      prevReviews.map((rev) =>
        rev.id === id ? { ...rev, likes: rev.likes + 1 } : rev
      )
    );
  };

  // Booking Operations
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone || !bookingDate || !bookingTime) {
      alert("Please fill in all booking fields.");
      return;
    }
    setIsSubmittingBooking(true);
    setTimeout(() => {
      setIsSubmittingBooking(false);
      setBookingSuccess(true);
    }, 1500);
  };

  const resetBooking = () => {
    setBookingName("");
    setBookingPhone("");
    setBookingDate("");
    setBookingTime("");
    setBookingGuests("2");
    setBookingSuccess(false);
  };

  // Filter gallery items
  const filteredGalleryItems = activeGalleryFilter === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeGalleryFilter);

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-dark-brown font-sans selection:bg-maroon selection:text-cream">
      
      {/* 1. PREMIUM HEADER */}
      <nav className="fixed top-0 w-full z-40 bg-[#FFF8E7]/90 backdrop-blur-md border-b border-gold/20 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="text-left">
              <span className="font-serif font-bold text-2xl tracking-wide text-maroon block transition-colors group-hover:text-gold">
                MAHARAJA
              </span>
              <span className="text-[10px] text-gold font-bold uppercase tracking-[0.2em] block -mt-1">
                Pure Veg · Valsad
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-dark-brown/80">
            <a href="#menu" className="hover:text-maroon transition-colors">Menu</a>
            <a href="#about" className="hover:text-maroon transition-colors">About</a>
            <a href="#why-choose-us" className="hover:text-maroon transition-colors">Why Choose Us</a>
            <a href="#gallery" className="hover:text-maroon transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-maroon transition-colors">Contact</a>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full hover:bg-maroon/5 transition-colors border border-gold/30 text-maroon"
              aria-label="View plate"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-maroon flex items-center justify-center text-[10px] font-bold text-cream shadow-md">
                  {cart.reduce((qty, i) => qty + i.quantity, 0)}
                </span>
              )}
            </button>
            <a 
              href="#book" 
              className="px-6 py-2.5 rounded-full bg-maroon text-cream text-xs font-bold uppercase tracking-wider transition-all hover:bg-maroon/90 hover:shadow-md hover:scale-[1.03] active:scale-[0.97]"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Controller */}
          <div className="flex md:hidden items-center gap-3">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-lg border border-gold/30 bg-maroon/5 text-maroon"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-maroon flex items-center justify-center text-[9px] font-bold text-cream">
                  {cart.reduce((qty, i) => qty + i.quantity, 0)}
                </span>
              )}
            </button>
            <button 
              className="p-2 text-maroon hover:text-gold"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FFF8E7] border-b border-gold/20 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-5 duration-200">
            <a 
              href="#menu" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-dark-brown hover:text-maroon font-semibold py-1"
            >
              Menu
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-dark-brown hover:text-maroon font-semibold py-1"
            >
              About
            </a>
            <a 
              href="#why-choose-us" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-dark-brown hover:text-maroon font-semibold py-1"
            >
              Why Choose Us
            </a>
            <a 
              href="#gallery" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-dark-brown hover:text-maroon font-semibold py-1"
            >
              Gallery
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-dark-brown hover:text-maroon font-semibold py-1"
            >
              Contact
            </a>
            <div className="pt-4 border-t border-gold/10 flex flex-col gap-3">
              <a 
                href="#book" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center px-4 py-3 rounded-full bg-maroon text-cream text-xs font-bold uppercase tracking-wider"
              >
                Order Now
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <section id="hero" className="relative pt-24 pb-20 md:py-36 overflow-hidden flex items-center min-h-[90vh] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-[#120a09] to-[#0d0706]">
        {/* Subtle grid lines background overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 text-gold text-xs font-bold tracking-widest w-fit uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PURE VEGETARIAN EXCELLENCE IN VALSAD</span>
            </div>
            
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-cream leading-tight">
              Pure Veg Delights <br />
              <span className="text-gold">
                in Valsad
              </span>
            </h1>
            
            <p className="text-cream/90 text-base sm:text-lg max-w-xl leading-relaxed">
              Home-Cooked Taste, Maharaja Hospitality. Experience the grandeur of authentic vegetarian flavors with legacy recipes and flawless service. Our pure veg elements make for culinary harmony.
            </p>

            {/* Quick Ratings & Price Stats */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 max-w-md">
              <div>
                <div className="flex items-center gap-1 text-gold font-bold text-xl sm:text-2xl">
                  <span>4.7</span>
                  <Star className="w-4.5 h-4.5 fill-gold text-gold" />
                </div>
                <p className="text-cream/70 text-xs mt-0.5">134 Reviews</p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <div className="text-cream font-bold text-xl sm:text-2xl">₹1–200</div>
                <p className="text-cream/70 text-xs mt-0.5">Per Person</p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <div className="text-emerald-400 font-semibold text-xl sm:text-2xl">100%</div>
                <p className="text-cream/70 text-xs mt-0.5">Pure Vegetarian</p>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#menu" 
                className="px-8 py-4 rounded-xl bg-maroon text-cream font-bold text-sm tracking-wide transition-all hover:bg-maroon/90 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Now</span>
              </a>
              <a 
                href="tel:+918200799807" 
                className="px-8 py-4 rounded-xl bg-transparent border border-cream/50 text-cream font-semibold text-sm tracking-wide transition-all hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>
            </div>
          </div>

          {/* Hero Right: Spinning Thali Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[410px] md:h-[410px]">
              {/* Outer Golden Glow Circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-gold to-maroon blur-[35px] opacity-20" />
              
              {/* Spinning Decorative Border */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-gold/30 animate-[spin_60s_linear_infinite]" />
              <div className="absolute -inset-8 rounded-full border border-gold/10 animate-[spin_100s_linear_infinite_reverse]" />

              {/* Food Image Container */}
              <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-gold/20 bg-neutral-900 shadow-2xl">
                <Image 
                  src="/maharaja_thali.png" 
                  alt="Maharaja Special Veg Thali"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-w-768px) 300px, 410px"
                />
              </div>

              {/* Float Badge */}
              <div className="absolute -bottom-2 -left-2 bg-[#FFF8E7] border border-gold/40 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 backdrop-blur-md">
                <div className="w-8 h-8 rounded-full bg-maroon/10 flex items-center justify-center text-maroon">
                  <Utensils className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-maroon font-bold uppercase tracking-wider">Veg Thali</p>
                  <p className="text-xs text-dark-brown font-semibold">Only ₹150 per plate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-24 px-4 sm:px-6 relative bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Image with Overlapping Badge */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[480px] h-[520px] rounded-3xl overflow-hidden shadow-xl">
              <Image 
                src="/about_kitchen.png" 
                alt="Chef preparing Maharaja dishes"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Overlapping Badge */}
            <div className="absolute bottom-6 left-6 sm:-left-6 bg-maroon border border-gold/40 px-6 py-5 rounded-2xl shadow-2xl flex flex-col justify-center min-w-[200px]">
              <span className="font-serif font-extrabold text-cream text-4xl block leading-none">20+</span>
              <span className="text-gold text-[10px] font-bold uppercase tracking-[0.2em] block mt-1">YEARS OF LEGACY</span>
            </div>
          </div>

          {/* Right Column: Text & Bullets */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
              <Sparkles className="w-5 h-5" />
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-maroon leading-tight">
              Royal Hospitality & <br />Home-Cooked Taste
            </h2>
            <p className="text-gold text-xs font-bold uppercase tracking-[0.2em] block -mt-2">
              Fresh, Hygienic & Delicious Since Day One
            </p>
            <div className="w-16 h-1 bg-gold rounded-full" />
            
            <p className="text-dark-brown/90 text-sm sm:text-base leading-relaxed">
              Maharaja Restaurant brings together authentic vegetarian flavors, affordability, and warm hospitality in the heart of Valsad. We believe great food should feel like home, which is why every dish is prepared with fresh ingredients, traditional recipes, and a commitment to hygiene and quality.
            </p>
            <p className="text-dark-brown/90 text-sm sm:text-base leading-relaxed">
              Whether you're joining us for a family dinner, grabbing a quick lunch, or ordering from home, we aim to deliver a royal dining experience without a royal price tag. We take pride in our hygienic dining environment and our commitment to using only the freshest seasonal ingredients.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-dark-brown text-sm">Authentic Recipes</h4>
                  <p className="text-dark-brown/60 text-xs mt-0.5">Passed down through generations</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-dark-brown text-sm">Fresh Ingredients</h4>
                  <p className="text-dark-brown/60 text-xs mt-0.5">Sourced daily from local farms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR MENU CATEGORIES */}
      <section id="menu" className="py-24 px-4 sm:px-6 bg-[#FFF8E7] border-t border-gold/10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] block mb-2">Our Signature Dishes</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-maroon">
              Popular Menu Categories
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
            <p className="text-dark-brown/70 mt-4 text-sm sm:text-base">
              Discover our curated selection of vegetarian delicacies from across the land. Click a category to view the complete interactive menu.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {/* Card 1: Chinese Bhel */}
            <div 
              onClick={() => {
                setActiveCategory("chinese_fast_food");
                document.getElementById("interactive-menu")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative h-[280px] rounded-3xl overflow-hidden shadow-md cursor-pointer group hover:shadow-xl transition-all"
            >
              <Image 
                src="/chinese_bhel.png" 
                alt="Chinese Bhel Category"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent flex flex-col justify-end p-6" style={{ contentVisibility: "auto" }}>
                <span className="text-gold text-[10px] font-bold uppercase tracking-widest">CHINESE & STREET FOOD</span>
                <h3 className="text-cream font-serif text-xl font-bold mt-1">Chinese Bhel</h3>
                <p className="text-cream/80 text-xs mt-1 opacity-90">Organic, classic taste, royal feel.</p>
                <span className="text-gold text-xs font-bold flex items-center gap-1 mt-4 group-hover:underline">
                  <span>View Category</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Card 2: Punjabi/Paneer */}
            <div 
              onClick={() => {
                setActiveCategory("mains");
                document.getElementById("interactive-menu")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative h-[280px] rounded-3xl overflow-hidden shadow-md cursor-pointer group hover:shadow-xl transition-all"
            >
              <Image 
                src="/paneer_angara.png" 
                alt="Paneer Angara Category"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent flex flex-col justify-end p-6" style={{ contentVisibility: "auto" }}>
                <span className="text-gold text-[10px] font-bold uppercase tracking-widest">PUNJABI & MAINS</span>
                <h3 className="text-cream font-serif text-xl font-bold mt-1">Paneer Angara</h3>
                <p className="text-cream/80 text-xs mt-1 opacity-90">Pure rich paneer gravy with smoky carbon flavor.</p>
                <span className="text-gold text-xs font-bold flex items-center gap-1 mt-4 group-hover:underline">
                  <span>View Category</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Card 3: South Indian */}
            <div 
              onClick={() => {
                setActiveCategory("south_indian");
                document.getElementById("interactive-menu")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative h-[280px] rounded-3xl overflow-hidden shadow-md cursor-pointer group hover:shadow-xl transition-all"
            >
              <Image 
                src="/south_indian.png" 
                alt="South Indian Category"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent flex flex-col justify-end p-6" style={{ contentVisibility: "auto" }}>
                <span className="text-gold text-[10px] font-bold uppercase tracking-widest">SOUTH INDIAN</span>
                <h3 className="text-cream font-serif text-xl font-bold mt-1">South Indian</h3>
                <p className="text-cream/80 text-xs mt-1 opacity-90">Homely, crisp dosa and soft idlis.</p>
                <span className="text-gold text-xs font-bold flex items-center gap-1 mt-4 group-hover:underline">
                  <span>View Category</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Card 4: Maharaja Thali */}
            <div 
              onClick={() => {
                setActiveCategory("thali");
                document.getElementById("interactive-menu")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative h-[280px] rounded-3xl overflow-hidden shadow-md cursor-pointer group hover:shadow-xl transition-all"
            >
              <Image 
                src="/veg_thali.png" 
                alt="Thalis Category"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent flex flex-col justify-end p-6" style={{ contentVisibility: "auto" }}>
                <span className="text-gold text-[10px] font-bold uppercase tracking-widest">TRADITIONAL THALIS</span>
                <h3 className="text-cream font-serif text-xl font-bold mt-1">Veg Thali</h3>
                <p className="text-cream/80 text-xs mt-1 opacity-90">A complete, royal meal experience for ₹150.</p>
                <span className="text-gold text-xs font-bold flex items-center gap-1 mt-4 group-hover:underline">
                  <span>View Category</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Menu Section Anchor */}
          <div id="interactive-menu" className="scroll-mt-24 pt-8">
            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-gold/10 pb-6">
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 ${
                    activeCategory === cat.id
                      ? "bg-maroon text-[#FFF8E7] shadow-md scale-105"
                      : "bg-white text-dark-brown/70 border border-gold/20 hover:text-maroon hover:border-maroon/30"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuItems[activeCategory]?.map((item) => (
                <div 
                  key={item.id} 
                  className="p-6 rounded-2xl bg-white border border-gold/10 hover:border-gold/30 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base sm:text-lg font-serif font-bold text-maroon group-hover:text-gold transition-colors">
                          {item.name}
                        </h3>
                        {item.tag && (
                          <span className="px-2 py-0.5 rounded bg-gold/10 border border-gold/30 text-[9px] text-maroon font-bold uppercase tracking-wider">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <span className="text-maroon font-serif font-extrabold text-base sm:text-lg whitespace-nowrap">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-dark-brown/70 text-xs sm:text-sm mb-4 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gold/5 mt-auto">
                    <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-semibold">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span>100% Veg</span>
                    </div>
                    
                    <button
                      onClick={() => addToCart(item)}
                      className="flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-maroon/5 hover:bg-maroon border border-maroon/20 hover:border-transparent text-maroon hover:text-[#FFF8E7] text-xs font-bold transition-all hover:scale-[1.03] active:scale-[0.97]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to Plate</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section id="why-choose-us" className="py-20 px-4 sm:px-6 bg-[#FFF8E7] border-t border-gold/10 relative">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] block mb-2">Our Standards</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-maroon">
              Why Diners Choose Maharaja
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          </div>

          {/* Grid Cards (5 Columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Card 1: Hygienic Kitchen */}
            <div className="p-6 rounded-2xl bg-white border border-gold/10 shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-maroon text-gold flex items-center justify-center mb-4">
                <ShieldCheck className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-serif text-base font-bold text-maroon mb-2">Hygienic Kitchen</h3>
              <p className="text-dark-brown/70 text-xs leading-relaxed">
                Strict sanitization and a pristine open-kitchen policy ensure your health and safety.
              </p>
            </div>

            {/* Card 2: Fresh Ingredients */}
            <div className="p-6 rounded-2xl bg-white border border-gold/10 shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-maroon text-gold flex items-center justify-center mb-4">
                <Leaf className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-serif text-base font-bold text-maroon mb-2">Fresh Ingredients</h3>
              <p className="text-dark-brown/70 text-xs leading-relaxed">
                We source only fresh, organic vegetables and high-quality spices every morning.
              </p>
            </div>

            {/* Card 3: Affordable Pricing */}
            <div className="p-6 rounded-2xl bg-white border border-gold/10 shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-maroon text-gold flex items-center justify-center mb-4">
                <Utensils className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-serif text-base font-bold text-maroon mb-2">Affordable Pricing</h3>
              <p className="text-dark-brown/70 text-xs leading-relaxed">
                Enjoy a royal dining experience and generous portions without a royal price tag (₹1-200).
              </p>
            </div>

            {/* Card 4: Family Friendly */}
            <div className="p-6 rounded-2xl bg-white border border-gold/10 shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-maroon text-gold flex items-center justify-center mb-4">
                <Users className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-serif text-base font-bold text-maroon mb-2">Family Friendly</h3>
              <p className="text-dark-brown/70 text-xs leading-relaxed">
                A warm, welcoming environment with spacious seating perfect for family gatherings.
              </p>
            </div>

            {/* Card 5: Fast Service */}
            <div className="p-6 rounded-2xl bg-white border border-gold/10 shadow-sm text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-maroon text-gold flex items-center justify-center mb-4">
                <Zap className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-serif text-base font-bold text-maroon mb-2">Fast Service</h3>
              <p className="text-dark-brown/70 text-xs leading-relaxed">
                Our humble and attentive staff ensures your hot meals are prepared and served promptly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GUEST EXPERIENCES (TESTIMONIALS) - UPDATED TO #800020 BACKGROUND */}
      <section id="reviews" className="py-24 px-4 sm:px-6 bg-maroon text-cream relative">
        <div className="max-w-7xl mx-auto text-center">
          
          <div className="flex justify-center mb-4 text-gold/60">
            <Quote className="w-12 h-12 fill-gold/20 text-gold" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-cream mb-16">
            Customer Testimonials
          </h2>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {reviews.map((rev) => (
              <div 
                key={rev.id}
                className="p-8 rounded-3xl bg-[#600018] border border-gold/10 text-left flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4 text-gold">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-cream/90 text-sm sm:text-base italic leading-relaxed">
                    "{rev.content}"
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/5">
                  <h4 className="font-bold text-cream text-sm">{rev.author}</h4>
                  <span className="text-[10px] text-gold font-bold uppercase tracking-wider block mt-0.5">
                    {rev.role}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Inline Review Form trigger */}
          <div className="max-w-xl mx-auto bg-[#600018] p-6 sm:p-8 rounded-3xl border border-gold/20 text-left">
            <h3 className="font-serif text-cream font-bold text-lg mb-2">Loved Your Meal?</h3>
            <p className="text-cream/70 text-xs mb-6">Leave us a rating and help other diners find Valsad's best pure-veg food.</p>
            
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="review-name" className="block text-cream/70 text-[10px] font-bold uppercase tracking-wider mb-1.5">Name</label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    placeholder="e.g., Rajesh Shah"
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#500010] border border-white/10 text-cream text-sm focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-cream/70 text-[10px] font-bold uppercase tracking-wider mb-1.5">Rating</label>
                  <div className="flex items-center gap-1 h-[42px]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star 
                          className={`w-5 h-5 ${
                            star <= newReviewRating 
                              ? "fill-gold text-gold" 
                              : "text-zinc-600"
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="review-content" className="block text-cream/70 text-[10px] font-bold uppercase tracking-wider mb-1.5">Your Review</label>
                <textarea
                  id="review-content"
                  rows={2}
                  required
                  placeholder="Tell us what you ordered and how you liked the service..."
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#500010] border border-white/10 text-cream text-sm focus:outline-none focus:border-gold/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gold hover:bg-gold/90 text-maroon font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Feedback</span>
              </button>

              {reviewSubmitSuccess && (
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl mt-2">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Review posted successfully in our guests feed!</span>
                </div>
              )}
            </form>
          </div>

        </div>
      </section>

      {/* 7. VISUAL JOURNEY (GALLERY WITH CATEGORY FILTERING) */}
      <section id="gallery" className="py-24 px-4 sm:px-6 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] block mb-2">Our Gallery</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight text-maroon">
              Visual Journey
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
            <p className="text-dark-brown/70 mt-4 text-sm sm:text-base">
              A glimpse into our food, restaurant interior, staff, and customer moments.
            </p>
          </div>

          {/* Gallery Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {[
              { id: "all", name: "All Images" },
              { id: "food", name: "Food" },
              { id: "interior", name: "Restaurant Interior" },
              { id: "staff", name: "Staff" },
              { id: "moments", name: "Customer Moments" }
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveGalleryFilter(filter.id)}
                className={`px-4.5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 ${
                  activeGalleryFilter === filter.id
                    ? "bg-maroon text-[#FFF8E7] shadow-sm"
                    : "bg-white text-dark-brown/70 border border-gold/20 hover:text-maroon hover:border-maroon/30"
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>

          {/* Mosaic Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] transition-all">
            {filteredGalleryItems.map((item) => (
              <div 
                key={item.id} 
                className={`relative rounded-2xl overflow-hidden shadow-sm group ${item.spanClass || "h-full"}`}
              >
                <Image 
                  src={item.src} 
                  alt={item.alt} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-end p-4 transition-opacity duration-300" style={{ contentVisibility: "auto" }}>
                  <span className="text-cream text-xs font-bold uppercase tracking-wider">{item.title}</span>
                </div>
              </div>
            ))}
            
            {filteredGalleryItems.length === 0 && (
              <div className="col-span-full py-16 text-center text-dark-brown/50 text-sm">
                No images available in this category. We will add more moments soon!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8. VISIT US TODAY (MAP & CONTACT) */}
      <section id="contact" className="py-24 px-4 sm:px-6 bg-[#FFF8E7] border-t border-gold/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Contact Details Card */}
            <div className="lg:col-span-5 bg-white border border-gold/20 rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col justify-between">
              <div className="space-y-6">
                <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] block">Visit Us Today</span>
                <h2 className="font-serif text-3xl font-extrabold text-maroon">
                  Locate Maharaja
                </h2>
                <div className="w-16 h-1 bg-gold rounded-full" />
                
                <p className="text-dark-brown/70 text-sm leading-relaxed">
                  We are located right in the heart of Valsad, making it extremely convenient for locals, commuters, and visitors. Stop by for royal vegetarian dining.
                </p>

                <div className="space-y-6 pt-4">
                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-maroon/5 flex items-center justify-center text-maroon shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-brown text-sm">Our Location</h4>
                      <p className="text-dark-brown/80 text-xs sm:text-sm mt-1 leading-relaxed">
                        Station Rd, beside Bhatia's Mobile, Kapadia Chal, Valsad, Gujarat 396001
                      </p>
                      <span className="text-[9px] font-semibold text-gold block mt-1.5 uppercase tracking-wider bg-gold/10 border border-gold/20 w-fit px-2 py-0.5 rounded">
                        Plus Code: JW5J+QP Valsad
                      </span>
                    </div>
                  </div>

                  {/* Call */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-maroon/5 flex items-center justify-center text-maroon shrink-0 mt-0.5">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-brown text-sm">Phone Number</h4>
                      <a href="tel:+918200799807" className="text-dark-brown/80 text-xs sm:text-sm mt-1 hover:text-maroon hover:underline block font-semibold">
                        +91 82007 99807
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-maroon/5 flex items-center justify-center text-maroon shrink-0 mt-0.5">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-brown text-sm">Opening Hours</h4>
                      <p className="text-dark-brown/80 text-xs sm:text-sm mt-1 font-medium">
                        Open Daily: 6:00 AM – 11:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gold/10">
                <a 
                  href="https://maps.google.com/?q=Maharaja+Restaurant+Station+Rd+Valsad" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-maroon text-cream font-bold text-xs uppercase tracking-wider text-center transition-all hover:bg-maroon/90 flex items-center justify-center gap-1 hover:scale-[1.01]"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>
                <a 
                  href="tel:+918200799807"
                  className="px-4 py-3 rounded-xl bg-transparent border border-maroon text-maroon font-bold text-xs uppercase tracking-wider text-center transition-all hover:bg-maroon/5 flex items-center justify-center gap-1 hover:scale-[1.01]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Real Embedded Google Map */}
            <div className="lg:col-span-7 h-[420px] lg:h-auto rounded-3xl overflow-hidden border border-gold/20 shadow-md">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3740.7578275990264!2d72.92900767598585!3d20.60814980206121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0c279435b6a71%3A0xc34b7f0fc6c28f32!2sMaharaja%20Restaurant!5e0!3m2!1sen!2sin!4v1719488000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Maharaja Restaurant Google Map Location"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 9. BOOKING SECTION */}
      <section id="book" className="py-20 px-4 sm:px-6 bg-[#FFF8E7] border-t border-gold/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] block mb-2">Reservations</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-maroon mb-4">
            Dine In Comfortably
          </h2>
          <p className="text-dark-brown/70 text-sm max-w-xl mx-auto mb-10 leading-relaxed">
            Reserve a table in advance to avoid waiting, especially during dinner hours. No booking charges!
          </p>

          {!bookingSuccess ? (
            <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left p-6 sm:p-8 rounded-3xl bg-white border border-gold/20 shadow-md">
              <div>
                <label htmlFor="booking-name" className="block text-dark-brown/60 text-[10px] font-bold uppercase tracking-wider mb-1.5">Name</label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  placeholder="Your Name"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8E7] border border-gold/20 text-dark-brown text-sm focus:outline-none focus:border-maroon/50 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="booking-phone" className="block text-dark-brown/60 text-[10px] font-bold uppercase tracking-wider mb-1.5">Phone Number</label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  placeholder="e.g., +91 82007 99807"
                  value={bookingPhone}
                  onChange={(e) => setBookingPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8E7] border border-gold/20 text-dark-brown text-sm focus:outline-none focus:border-maroon/50 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="booking-guests" className="block text-dark-brown/60 text-[10px] font-bold uppercase tracking-wider mb-1.5">Guests</label>
                <select
                  id="booking-guests"
                  value={bookingGuests}
                  onChange={(e) => setBookingGuests(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8E7] border border-gold/20 text-dark-brown text-sm focus:outline-none focus:border-maroon/50 transition-colors"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="4">4 People</option>
                  <option value="6">6+ People (Party)</option>
                </select>
              </div>

              <div>
                <label htmlFor="booking-date" className="block text-dark-brown/60 text-[10px] font-bold uppercase tracking-wider mb-1.5">Date</label>
                <input
                  id="booking-date"
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8E7] border border-gold/20 text-dark-brown text-sm focus:outline-none focus:border-maroon/50 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="booking-time" className="block text-dark-brown/60 text-[10px] font-bold uppercase tracking-wider mb-1.5">Time</label>
                <input
                  id="booking-time"
                  type="time"
                  required
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8E7] border border-gold/20 text-dark-brown text-sm focus:outline-none focus:border-maroon/50 transition-colors"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={isSubmittingBooking}
                  className="w-full py-2.5 rounded-xl bg-maroon hover:bg-maroon/90 text-cream font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 h-10 flex items-center justify-center"
                >
                  {isSubmittingBooking ? "Booking..." : "Book Table"}
                </button>
              </div>
            </form>
          ) : (
            <div className="p-8 rounded-3xl bg-emerald-5 border border-emerald-200 max-w-md mx-auto text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-dark-brown font-bold text-lg">Table Reserved Successfully!</h3>
              <div className="text-dark-brown/80 text-xs space-y-1 py-3 border-y border-emerald-200/50">
                <p><strong>Name:</strong> {bookingName}</p>
                <p><strong>Guests:</strong> {bookingGuests} People</p>
                <p><strong>Date/Time:</strong> {bookingDate} @ {bookingTime}</p>
              </div>
              <p className="text-dark-brown/60 text-xs">
                We have registered your booking for {bookingPhone}. Show this screen at the reception desk.
              </p>
              <button
                onClick={resetBooking}
                className="px-6 py-2.5 rounded-full bg-maroon text-cream text-xs font-semibold hover:bg-maroon/90 transition-all"
              >
                Book Another Table
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 10. FOOTER - UPDATED TO #800020 BACKGROUND */}
      <footer className="bg-maroon text-cream/70 py-16 px-4 sm:px-6 border-t border-gold/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm leading-relaxed mb-12">
          {/* Col 1 */}
          <div className="space-y-4">
            <span className="font-serif font-bold text-2xl text-gold tracking-wide block">MAHARAJA</span>
            <p className="text-gold text-[10px] font-bold uppercase tracking-[0.2em] block -mt-3">
              Affordable Food, Royal Experience
            </p>
            <p className="text-cream/90 text-xs">
              Redefining the vegetarian dining experience with legacy recipes, warm service, and spotless kitchen hygiene.
            </p>
            <div className="flex items-center gap-3 text-gold">
              <a href="#" className="hover:text-gold transition-colors" aria-label="Facebook"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="hover:text-gold transition-colors" aria-label="Instagram"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-gold transition-colors" aria-label="Twitter"><Twitter className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Col 2: Popular Dishes */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-gold text-base">Popular Dishes</h4>
            <ul className="space-y-2 text-xs">
              <li>Chinese Bhel</li>
              <li>Triple Rice</li>
              <li>Paneer Angara</li>
              <li>Veg Thali</li>
              <li>South Indian Dosa</li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-gold text-base">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#menu" className="hover:underline hover:text-gold transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:underline hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#why-choose-us" className="hover:underline hover:text-gold transition-colors">Why Choose Us</a></li>
              <li><a href="#book" className="hover:underline hover:text-gold transition-colors">Reservations</a></li>
            </ul>
          </div>

          {/* Col 4: Support */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-gold text-base">Support & Hours</h4>
            <ul className="space-y-2 text-xs">
              <li>Daily: 6:00 AM – 11:00 PM</li>
              <li>Customer Care: +91 82007 99807</li>
              <li>Valsad Station Rd, Gujarat</li>
              <li><a href="#reviews" className="hover:underline hover:text-gold transition-colors">Guest Feedback</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p className="text-cream/50">© 2026 Maharaja Restaurant. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline text-cream/60">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:underline text-cream/60">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* 11. PLATE / CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Backdrop overlay */}
          <div 
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#FFF8E7] border-l border-gold/20 flex flex-col h-full shadow-2xl animate-in slide-in-from-right duration-300">
              
              {/* Header */}
              <div className="px-6 py-6 border-b border-gold/15 flex items-center justify-between bg-white">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-full bg-maroon/10 text-maroon">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-serif font-bold text-maroon">Your Royal Plate</h2>
                    <p className="text-[10px] text-dark-brown/60">Customize your ordering sheet</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-maroon/5 text-dark-brown/70 hover:text-maroon transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-maroon/5 border border-gold/20 flex items-center justify-center text-maroon/40">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="font-serif text-maroon font-bold text-sm">Your plate is empty</p>
                      <p className="text-dark-brown/50 text-xs mt-1">Browse our menu and add your favorite dishes.</p>
                    </div>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-5 py-2.5 rounded-full bg-maroon text-cream text-xs font-bold hover:bg-maroon/95 transition-all"
                    >
                      Start Adding Items
                    </button>
                  </div>
                ) : (
                  cart.map((cartItem) => (
                    <div 
                      key={cartItem.item.id} 
                      className="p-4 rounded-2xl bg-white border border-gold/10 flex items-center justify-between gap-4 group"
                    >
                      <div className="space-y-1">
                        <span className="text-[9px] text-gold font-bold uppercase tracking-wider block">Veg Dish</span>
                        <h4 className="text-maroon font-serif font-bold text-sm">{cartItem.item.name}</h4>
                        <p className="text-dark-brown/60 text-xs">₹{cartItem.item.price} each</p>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Quantity controls */}
                        <div className="flex items-center rounded-lg border border-gold/20 bg-[#FFF8E7] overflow-hidden">
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, -1)}
                            className="p-1.5 hover:bg-maroon/5 text-dark-brown hover:text-maroon transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-dark-brown">{cartItem.quantity}</span>
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, 1)}
                            className="p-1.5 hover:bg-maroon/5 text-dark-brown hover:text-maroon transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Delete */}
                        <button
                          onClick={() => removeFromCart(cartItem.item.id)}
                          className="p-2 rounded-lg hover:bg-red-50 text-dark-brown/40 hover:text-red-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Bill Details & Actions */}
              {cart.length > 0 && (
                <div className="border-t border-gold/15 px-4 sm:px-6 py-6 bg-white space-y-4">
                  {/* Summary */}
                  <div className="space-y-2 text-xs sm:text-sm text-dark-brown/80">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-dark-brown">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-dark-brown/60">
                      <span>CGST (2.5%)</span>
                      <span>₹{cgst}</span>
                    </div>
                    <div className="flex justify-between text-dark-brown/60">
                      <span>SGST (2.5%)</span>
                      <span>₹{sgst}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-maroon pt-2 border-t border-gold/10">
                      <span>Grand Total</span>
                      <span className="font-serif">₹{grandTotal}</span>
                    </div>
                  </div>

                  {/* Call to action triggers */}
                  <div className="space-y-2 pt-2">
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-xl bg-emerald-600 text-cream font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-emerald-700 transition-all hover:scale-[1.01] active:scale-[0.99]"
                    >
                      <MessageSquare className="w-4 h-4 fill-[#FFF8E7]" />
                      <span>Send Order on WhatsApp</span>
                    </a>
                    
                    <a
                      href="tel:+918200799807"
                      className="w-full py-3 rounded-xl bg-maroon/5 hover:bg-maroon/10 border border-maroon/20 text-maroon font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Restaurant to Confirm</span>
                    </a>
                  </div>

                  <p className="text-[10px] text-dark-brown/40 text-center leading-relaxed">
                    Clicking "Send Order on WhatsApp" will pre-fill your order details. You can specify dine-in, delivery or pickup directly in the message.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
