"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Sparkles,
  Camera,
  Upload,
  RefreshCw,
  Scissors,
  CheckCircle,
  MapPin,
  Star,
  Receipt,
  Truck,
  CreditCard,
  Printer,
  Check,
  X,
  ShieldCheck
} from "lucide-react";

interface Product {
  id: string;
  brand: string;
  title: string;
  category: string;
  gender: "male" | "female" | "kids" | "all";
  price: number;
  originalPrice: number;
  discount: string;
  seasonMatch: string;
  undertoneMatch: string;
  displayImage: string;
  rating: number;
  ratingCount: number;
  fabric: string;
  tailorEligible?: boolean;
}

const defaultCatalog: Product[] = [
  {
    id: "p-1",
    brand: "FabIndia Handloom",
    title: "Pure Khadi Mandarin Collar Festive Kurta",
    category: "Ethnic Wear",
    gender: "male",
    price: 1899,
    originalPrice: 3499,
    discount: "45% OFF",
    seasonMatch: "Autumn",
    undertoneMatch: "Warm (Golden/Yellow)",
    displayImage: "/men-kurta.png",
    rating: 4.5,
    ratingCount: 1420,
    fabric: "100% Handspun Khadi",
    tailorEligible: true
  },
  {
    id: "p-2",
    brand: "Roadster Denim Co.",
    title: "Indigo Washed Trucker Denim Jacket",
    category: "Casuals",
    gender: "male",
    price: 2499,
    originalPrice: 4999,
    discount: "50% OFF",
    seasonMatch: "Winter",
    undertoneMatch: "Cool (Rosy/Red)",
    displayImage: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop",
    rating: 4.3,
    ratingCount: 2310,
    fabric: "Rigid Denim",
    tailorEligible: false
  },
  {
    id: "p-3",
    brand: "Anouk Artisan",
    title: "Chanderi Silk Floral Embroidered Kurti",
    category: "Ethnic Wear",
    gender: "female",
    price: 2199,
    originalPrice: 4399,
    discount: "50% OFF",
    seasonMatch: "Spring",
    undertoneMatch: "Warm (Golden/Yellow)",
    displayImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop",
    rating: 4.7,
    ratingCount: 3840,
    fabric: "Chanderi Silk",
    tailorEligible: true
  },
  {
    id: "p-4",
    brand: "Louis Philippe",
    title: "Navy Blue Wool Blend 2-Piece Slim Suit",
    category: "Formal",
    gender: "male",
    price: 6499,
    originalPrice: 12999,
    discount: "50% OFF",
    seasonMatch: "Winter",
    undertoneMatch: "Cool (Rosy/Red)",
    displayImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop",
    rating: 4.8,
    ratingCount: 910,
    fabric: "Italian Wool Blend",
    tailorEligible: true
  },
  {
    id: "p-5",
    brand: "WROGN Studio",
    title: "Printed Breathable Linen Slim Casual Shirt",
    category: "Casuals",
    gender: "male",
    price: 1499,
    originalPrice: 2999,
    discount: "50% OFF",
    seasonMatch: "Autumn",
    undertoneMatch: "Warm (Golden/Yellow)",
    displayImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop",
    rating: 4.4,
    ratingCount: 1680,
    fabric: "Pure Organic Linen",
    tailorEligible: true
  },
  {
    id: "p-6",
    brand: "Biba Couture",
    title: "Zari Embroidered Anarkali Flared Kurta Set",
    category: "Ethnic Wear",
    gender: "female",
    price: 3899,
    originalPrice: 7999,
    discount: "51% OFF",
    seasonMatch: "Spring",
    undertoneMatch: "Warm (Golden/Yellow)",
    displayImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop",
    rating: 4.9,
    ratingCount: 2900,
    fabric: "Georgette Silk",
    tailorEligible: true
  },
  {
    id: "p-7",
    brand: "Gini & Jony",
    title: "Boys Festive Sherwani Set with Dhoti",
    category: "Ethnic Wear",
    gender: "kids",
    price: 1599,
    originalPrice: 3199,
    discount: "50% OFF",
    seasonMatch: "Autumn",
    undertoneMatch: "Warm (Golden/Yellow)",
    displayImage: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&auto=format&fit=crop",
    rating: 4.6,
    ratingCount: 820,
    fabric: "Silk Blend",
    tailorEligible: true
  },
  {
    id: "p-8",
    brand: "Hopscotch",
    title: "Girls Embroidered Net Party Gown",
    category: "Ethnic Wear",
    gender: "kids",
    price: 1399,
    originalPrice: 2799,
    discount: "50% OFF",
    seasonMatch: "Spring",
    undertoneMatch: "Warm (Golden/Yellow)",
    displayImage: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&auto=format&fit=crop",
    rating: 4.7,
    ratingCount: 650,
    fabric: "Net & Satin",
    tailorEligible: false
  },
  {
    id: "p-9",
    brand: "U.S. Polo Kids",
    title: "Boys Striped Cotton Pique Polo T-Shirt",
    category: "Casuals",
    gender: "kids",
    price: 899,
    originalPrice: 1799,
    discount: "50% OFF",
    seasonMatch: "Summer",
    undertoneMatch: "Neutral",
    displayImage: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&auto=format&fit=crop",
    rating: 4.5,
    ratingCount: 1100,
    fabric: "100% Breathable Cotton",
    tailorEligible: false
  }
];

const verifiedTailorsList = [
  {
    id: "t-1",
    name: "Master Rafiq Ahmed",
    experience: "18+ Years",
    rating: 4.9,
    specialty: "Kurta, Sherwani & Bespoke Suits",
    location: "Kolkata & Howrah Central",
    turnaround: "48 Hours Doorstep",
    verified: true
  },
  {
    id: "t-2",
    name: "Sangeeta Tailoring Atelier",
    experience: "12+ Years",
    rating: 4.8,
    specialty: "Blouse, Kurti & Anarkali Alterations",
    location: "Salt Lake & New Town",
    turnaround: "24 Hours Doorstep",
    verified: true
  },
  {
    id: "t-3",
    name: "Bespoke Stitch Craftsmen",
    experience: "22+ Years",
    rating: 5.0,
    specialty: "Tuxedos, Mandarin Blazers & Trousers",
    location: "Park Street & South Kolkata",
    turnaround: "72 Hours Doorstep",
    verified: true
  }
];

export default function Home() {
  const [activeGender, setActiveGender] = useState<"all" | "male" | "female">("all");
  const [selectedSeason, setSelectedSeason] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role: string; address?: string } | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isLoginView, setIsLoginView] = useState(true);
  const [authForm, setAuthForm] = useState({ email: "", password: "", role: "BUYER", name: "", address: "" });
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [userProfileModalOpen, setUserProfileModalOpen] = useState(false);

  // AI Tone Analysis States
  const [styleResult, setStyleResult] = useState<any>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [onlyMatches, setOnlyMatches] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);

  // Tailor & Cart States
  const [cart, setCart] = useState<{ product: Product; tailorAddon: boolean }[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [sizeChartModalOpen, setSizeChartModalOpen] = useState(false);
  const [selectedTailorForFit, setSelectedTailorForFit] = useState<any>(null);
  const [measurementType, setMeasurementType] = useState<"standard" | "custom">("standard");
  const [selectedStandardSize, setSelectedStandardSize] = useState("L (40)");
  const [customMeasurements, setCustomMeasurements] = useState({
    chest: "40",
    waist: "34",
    shoulder: "18",
    length: "42",
    sleeve: "25",
    visitDate: "Tomorrow (Morning Slot: 10 AM - 1 PM)",
    specialNotes: "Slim fit cut with extra comfort"
  });
  const [savedBookings, setSavedBookings] = useState<any[]>([]);

  // Checkout Form
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [upiIdInput, setUpiIdInput] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });

  const [orderId, setOrderId] = useState("");
  const [shippingDetails, setShippingDetails] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "UPI"
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      alert("Camera access denied ya device available nahi hai.");
      setCameraActive(false);
    }
  };

  const captureCameraPhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], "selfie.jpg", { type: "image/jpeg" });
          handleUserPhotoUpload({ target: { files: [file] } } as any);
        }
      }, "image/jpeg");
    }
    const stream = videoRef.current.srcObject as MediaStream;
    stream?.getTracks().forEach((t) => t.stop());
    setCameraActive(false);
    setPhotoModalOpen(false);
  };

  const closePhotoModal = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream?.getTracks().forEach((t) => t.stop());
    }
    setCameraActive(false);
    setPhotoModalOpen(false);
  };

  const handleUserPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setPhotoPreview(previewUrl);
    setAnalyzing(true);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = previewUrl;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const sampleSize = 120;
      canvas.width = sampleSize;
      canvas.height = sampleSize;
      if (!ctx) {
        setAnalyzing(false);
        return;
      }
      ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const startX = Math.floor(sampleSize * 0.35);
      const startY = Math.floor(sampleSize * 0.35);
      const patchSize = Math.floor(sampleSize * 0.3);
      const imgData = ctx.getImageData(startX, startY, patchSize, patchSize).data;

      let rSum = 0, gSum = 0, bSum = 0, count = 0;
      for (let i = 0; i < imgData.length; i += 4) {
        const r = imgData[i];
        const g = imgData[i + 1];
        const b = imgData[i + 2];
        if (r > 40 && g > 25 && b > 15 && r > b) {
          rSum += r;
          gSum += g;
          bSum += b;
          count++;
        }
      }

      const rAvg = count > 0 ? rSum / count : 160;
      const gAvg = count > 0 ? gSum / count : 120;
      const bAvg = count > 0 ? bSum / count : 95;

      const sR = rAvg / 255;
      const sG = gAvg / 255;
      const sB = bAvg / 255;
      const toLinear = (c: number) => c > 0.04045 ? Math.pow((c + 0.055) / 1.055, 2.4) : c / 12.92;
      const linR = toLinear(sR);
      const linG = toLinear(sG);
      const linB = toLinear(sB);

      const Xval = (linR * 0.4124 + linG * 0.3576 + linB * 0.1805) / 0.95047;
      const Yval = (linR * 0.2126 + linG * 0.7152 + linB * 0.0722) / 1.0;
      const Zval = (linR * 0.0193 + linG * 0.1192 + linB * 0.9505) / 1.08883;

      const f = (t: number) => t > 0.008856 ? Math.pow(t, 1 / 3) : (7.787 * t) + (16 / 116);
      const fx = f(Xval);
      const fy = f(Yval);
      const fz = f(Zval);

      const L = Math.max(0, 116 * fy - 16);
      const aVal = 500 * (fx - fy);
      const bVal = 200 * (fy - fz);
      const calculatedIta = Number(((Math.atan2(L - 50, bVal === 0 ? 0.001 : bVal) * 180) / Math.PI).toFixed(2));

      let calculatedBand = "Tan";
      if (calculatedIta > 55) calculatedBand = "Very Light";
      else if (calculatedIta > 41) calculatedBand = "Light";
      else if (calculatedIta > 28) calculatedBand = "Intermediate";
      else if (calculatedIta > 10) calculatedBand = "Tan";
      else if (calculatedIta > -30) calculatedBand = "Brown";
      else calculatedBand = "Dark";

      const hueAngle = (Math.atan2(bVal, aVal) * 180 / Math.PI + 360) % 360;
      let calculatedUndertone = "Warm (Golden/Yellow)";
      if (hueAngle < 50) calculatedUndertone = "Cool (Rosy/Red)";
      else if (hueAngle <= 65) calculatedUndertone = "Neutral";
      else if (bVal > 18 && aVal < 12) calculatedUndertone = "Olive";

      const detectedGender = (rAvg - bAvg > 45 && img.height >= img.width) ? "Male" : (bAvg > 115 ? "Female" : "Male");
      const detectedSeason = calculatedIta < 25 ? "Autumn" : (calculatedUndertone.includes("Cool") ? "Winter" : "Spring");

      setTimeout(() => {
        setAnalyzing(false);
        setStyleResult({
          gender: detectedGender,
          color_season: detectedSeason,
          measured: {
            ita: calculatedIta,
            band: calculatedBand,
            undertone: calculatedUndertone,
            lab: [Math.round(L), Math.round(aVal), Math.round(bVal)]
          }
        });

        setActiveGender(detectedGender.toLowerCase() as "all" | "male" | "female");
        setSelectedSeason(detectedSeason);
        setOnlyMatches(true);
      }, 700);
    };
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authForm.email || !authForm.password) return;
    const name = authForm.name || authForm.email.split("@")[0];
    const loggedInUser = { name, email: authForm.email, role: "BUYER", address: authForm.address };
    setCurrentUser(loggedInUser);
    setShippingDetails((prev) => ({
      ...prev,
      fullName: name,
      address: authForm.address || prev.address
    }));
    setAuthModalOpen(false);
    setAuthNotice(null);

    if (pendingCheckout) {
      setPendingCheckout(false);
      setOrderId("MYN-ORD-" + Date.now().toString().slice(-6));
      setOrderPlaced(false);
      setCheckoutModalOpen(true);
    }
  };

  const addToCart = (product: Product, tailorAddon = false) => {
    setCart((prev) => [...prev, { product, tailorAddon }]);
    setIsCartOpen(true);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const initiateCheckout = () => {
    if (!currentUser) {
      setPendingCheckout(true);
      setAuthNotice("Order place karne ke liye pehle apna account Login ya Sign Up karein.");
      setIsCartOpen(false);
      setIsLoginView(true);
      setAuthModalOpen(true);
      return;
    }
    setShippingDetails((prev) => ({
      ...prev,
      fullName: prev.fullName || currentUser.name || "",
      phone: prev.phone || "",
      address: prev.address || currentUser.address || ""
    }));
    setIsCartOpen(false);
    setOrderId("MYN-ORD-" + Date.now().toString().slice(-6));
    setOrderPlaced(false);
    setCheckoutModalOpen(true);
  };

  // Price calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.price, 0);
  const tailorCost = cart.reduce((acc, item) => acc + (item.tailorAddon ? 350 : 0), 0);
  const gst = Math.round((subtotal + tailorCost) * 0.05);
  const deliveryFee = subtotal > 1199 ? 0 : 79;
  const platformFee = 29;
  const grandTotal = subtotal + tailorCost + gst + deliveryFee + platformFee;

  // Filter Catalog by Gender & Season
  const filteredCatalog = defaultCatalog.filter((item) => {
    if (activeGender !== "all" && item.gender !== "all" && item.gender !== activeGender) {
      return false;
    }
    if (selectedSeason !== "all") {
      if (item.seasonMatch.toLowerCase() !== selectedSeason.toLowerCase()) {
        return false;
      }
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return item.title.toLowerCase().includes(q) || item.brand.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#f5f5f6] text-[#282c3f] font-sans antialiased">
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUserPhotoUpload} />

      {/* Top Sticky Header */}
      <header className="sticky top-0 z-50 bg-white shadow-xs border-b border-neutral-100">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/bharatbazzar-logo.png"
                alt="BharatBazzar Logo"
                className="h-14 md:h-16 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <div className="flex flex-col justify-center">
                <span className="text-2xl md:text-3xl font-black tracking-tight text-[#071c3d] leading-none">
                  Bharat<span className="text-[#ff6000]">Bazzar</span>
                </span>
                <span className="text-[10px] font-bold text-neutral-500 tracking-wider mt-0.5 hidden sm:block">
                  Shop More • Save More • Proudly Indian
                </span>
              </div>
            </Link>

            <nav className="hidden xl:flex items-center gap-7 text-[13px] font-bold tracking-wider text-[#282c3f]">
              <span className="text-[#ff3f6c] border-b-2 border-[#ff3f6c] py-6">DISCOVER</span>
              <a href="#catalog" className="text-neutral-700 hover:text-[#ff3f6c] py-6 transition">COLLECTIONS</a>
              <a href="#tailors" className="text-neutral-700 hover:text-[#ff3f6c] py-6 transition">DOORSTEP TAILORS</a>
              <button
                onClick={() => setPhotoModalOpen(true)}
                className="py-1.5 px-3 rounded-full bg-gradient-to-r from-amber-500 to-pink-500 text-white text-xs font-extrabold flex items-center gap-1 hover:opacity-95 cursor-pointer shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" /> AI Skin Tone Match
              </button>
            </nav>
          </div>

          <div className="flex-1 max-w-lg relative hidden sm:block">
            <Search className="w-4 h-4 text-[#696e79] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f5f5f6] text-[#282c3f] placeholder:text-[#696e79] text-xs py-2.5 pl-10 pr-4 rounded-md focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#ff3f6c] transition"
            />
          </div>

          <div className="flex items-center gap-6 text-[#282c3f]">
            {currentUser ? (
              <button
                onClick={() => setUserProfileModalOpen(true)}
                className="flex flex-col items-center gap-0.5 text-[#282c3f] hover:text-[#ff3f6c] transition cursor-pointer"
              >
                <User className="w-5 h-5 text-[#ff3f6c]" />
                <span className="text-[11px] font-bold max-w-[65px] truncate">{currentUser.name}</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsLoginView(true);
                  setAuthModalOpen(true);
                }}
                className="flex flex-col items-center gap-0.5 text-[#282c3f] hover:text-[#ff3f6c] transition cursor-pointer"
              >
                <User className="w-5 h-5" />
                <span className="text-[11px] font-bold">Profile</span>
              </button>
            )}

            <button
              onClick={() => setIsWishlistOpen(true)}
              className="flex flex-col items-center gap-0.5 text-[#282c3f] hover:text-[#ff3f6c] transition cursor-pointer relative"
            >
              <Heart className="w-5 h-5" />
              <span className="text-[11px] font-bold">Wishlist</span>
              {wishlist.length > 0 && (
                <span className="absolute -top-1 right-1 bg-[#ff3f6c] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="flex flex-col items-center gap-0.5 text-[#282c3f] hover:text-[#ff3f6c] transition cursor-pointer relative"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="text-[11px] font-bold">Bag</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 right-0.5 bg-[#ff3f6c] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero & Tone Result Banner */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 bg-gradient-to-r from-[#eef2f5] to-[#f8f9fb] rounded-3xl overflow-hidden relative min-h-[300px] flex items-center justify-between p-8 md:p-10 border border-neutral-200/80">
            <div className="max-w-md space-y-3 z-10">
              <span className="inline-block px-3 py-1 bg-black text-white text-[11px] font-black uppercase tracking-widest rounded-md">
                BIG FASHION FESTIVAL
              </span>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-[#282c3f] leading-none">
                CRAFTED FOR YOUR <span className="text-[#ff3f6c]">UNIQUE TONE.</span>
              </h1>
              <p className="text-xs md:text-sm text-[#535766] font-medium leading-relaxed">
                Scan your skin undertone with CIELAB ITA° precision. Get seasonal recommendations and doorstep tailored fits.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setPhotoModalOpen(true)}
                  className="px-6 py-3 bg-[#ff3f6c] hover:bg-[#e0355d] text-white font-extrabold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" /> AI Tone Matching
                </button>
                <a
                  href="#tailors"
                  className="px-5 py-3 bg-white hover:bg-neutral-50 text-[#282c3f] font-bold text-xs rounded-xl border border-neutral-300 transition"
                >
                  Doorstep Tailors
                </a>
              </div>
            </div>

            <div className="hidden sm:block absolute right-6 bottom-0 top-6 w-64 md:w-80 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop"
                alt="Model"
                className="w-full h-full object-cover object-top rounded-2xl shadow-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {styleResult ? (
              <div className="bg-white p-6 rounded-3xl border border-amber-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4 text-amber-600" />
                    <h4 className="font-extrabold text-xs text-neutral-900 uppercase">Skin Tone Analysis</h4>
                  </div>
                  <button
                    onClick={() => setPhotoModalOpen(true)}
                    className="text-[11px] text-amber-700 font-bold hover:underline"
                  >
                    Change Photo
                  </button>
                </div>

                {photoPreview && (
                  <div className="relative h-36 w-full rounded-xl overflow-hidden border bg-neutral-100">
                    <img src={photoPreview} alt="Face" className="w-full h-full object-cover" />
                    {analyzing && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" /> Analyzing...
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-neutral-50 p-3 rounded-xl border space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Detected Gender:</span>
                    <span className="font-bold text-amber-900">{styleResult.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Individual Typology:</span>
                    <span className="font-mono font-bold">{styleResult.measured.ita}° ({styleResult.measured.band})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500 font-medium">Undertone:</span>
                    <span className="font-bold text-amber-700">{styleResult.measured.undertone}</span>
                  </div>
                  <div className="flex justify-between border-t pt-1">
                    <span className="text-neutral-500 font-medium">Recommended Season:</span>
                    <span className="font-black text-[#ff3f6c]">{styleResult.color_season}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div
                onClick={() => setPhotoModalOpen(true)}
                className="bg-white p-6 rounded-3xl border border-dashed border-neutral-300 hover:border-[#ff3f6c] transition cursor-pointer flex flex-col items-center justify-center text-center space-y-3 flex-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#ff3f6c]/10 text-[#ff3f6c] flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-neutral-900">Upload Selfie for Season Matching</h4>
                  <p className="text-xs text-neutral-500 mt-1">Get custom color season matching for your skin tone.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Catalog & Filter Navigation Bar */}
      <section id="catalog" className="max-w-[1400px] mx-auto px-4 md:px-8 mt-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-[#282c3f] tracking-tight uppercase">
             Curated Collections  ({filteredCatalog.length} Items)
            </h2>
            <p className="text-xs text-neutral-500 font-medium">Filter by gender or AI analyzed color season</p>
          </div>

          {/* DUAL FILTER BAR: GENDER + SEASON */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Gender Filters */}
            <div className="flex items-center gap-1 bg-neutral-200/60 p-1 rounded-xl">
              {(["all", "male", "female"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setActiveGender(g)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition cursor-pointer ${
                    activeGender === g
                      ? "bg-white text-neutral-900 shadow-xs"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {g === "all" ? "All" : g === "male" ? "Men" : "Women"}
                </button>
              ))}
            </div>

            {/* AI Season Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 bg-neutral-200/60 p-1 rounded-xl">
              <span className="text-[10px] font-black uppercase text-neutral-500 px-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#ff3f6c]" /> Season:
              </span>
              {(["all", "Autumn", "Winter", "Spring", "Summer"] as const).map((season) => {
                const isAiRecommended = styleResult?.color_season?.toLowerCase() === season.toLowerCase();
                const isSelected = selectedSeason.toLowerCase() === season.toLowerCase();
                return (
                  <button
                    key={season}
                    type="button"
                    onClick={() => setSelectedSeason(season)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#ff3f6c] text-white shadow-xs"
                        : "text-neutral-600 hover:text-neutral-900 bg-transparent"
                    }`}
                  >
                    <span>{season === "all" ? "All Seasons" : season}</span>
                    {isAiRecommended && (
                      <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-black uppercase ${
                        isSelected ? "bg-white text-[#ff3f6c]" : "bg-[#ff3f6c]/20 text-[#ff3f6c]"
                      }`}>
                        AI Pick
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {filteredCatalog.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-neutral-200/80 overflow-hidden shadow-2xs hover:shadow-lg transition flex flex-col group relative"
            >
              <div className="relative aspect-[3/4] w-full bg-neutral-100 overflow-hidden">
                <img
                  src={product.displayImage}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />

                <div className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-bold text-neutral-800 flex items-center gap-1 shadow-2xs">
                  <span>{product.rating}</span>
                  <Star className="w-2.5 h-2.5 fill-emerald-600 text-emerald-600" />
                  <span className="text-neutral-400 font-normal">| {product.ratingCount}</span>
                </div>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center transition shadow-2xs cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      wishlist.includes(product.id) ? "fill-[#ff3f6c] text-[#ff3f6c]" : "text-neutral-600"
                    }`}
                  />
                </button>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-xs text-[#282c3f] tracking-tight uppercase truncate">
                    {product.brand}
                  </h3>
                  <p className="text-[11px] text-[#535766] truncate mt-0.5">{product.title}</p>
                  <span className="inline-block mt-1 text-[9px] bg-neutral-100 text-neutral-600 font-bold px-1.5 py-0.5 rounded">
                    {product.seasonMatch} Match
                  </span>
                </div>

                <div className="mt-3 pt-2 border-t border-neutral-100">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-xs font-black text-[#282c3f]">₹{product.price}</span>
                    <span className="text-[10px] text-neutral-400 line-through">₹{product.originalPrice}</span>
                    <span className="text-[10px] font-bold text-[#ff905a]">{product.discount}</span>
                  </div>

                  <div className="flex gap-1.5 mt-2.5">
                    <button
                      onClick={() => addToCart(product, false)}
                      className="flex-1 py-1.5 bg-black hover:bg-neutral-800 text-white text-[11px] font-bold rounded-md transition cursor-pointer"
                    >
                      Add to Bag
                    </button>
                    {product.tailorEligible && (
                      <button
                        onClick={() => addToCart(product, true)}
                        className="py-1.5 px-2 bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold rounded-md transition cursor-pointer"
                        title="Add with Doorstep Tailor Alteration (+₹350)"
                      >
                        +Fit
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Doorstep Verified Master Tailors */}
      <section id="tailors" className="max-w-[1400px] mx-auto px-4 md:px-8 mt-16 mb-20">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-2 border border-emerald-200">
                <Scissors className="w-3.5 h-3.5 text-emerald-700" /> Doorstep Tailoring Service
              </span>
              <h2 className="text-2xl font-black text-[#282c3f]">Verified Master Tailors Near You</h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Book an authenticated local tailor for home measurement and trial fittings before releasing final payment.
              </p>
            </div>
            <span className="text-xs text-neutral-600 font-semibold bg-neutral-100 px-3 py-1.5 rounded-xl border">
              Fixed ₹350 Home Visit & Trial
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {verifiedTailorsList.map((tailor) => (
              <div
                key={tailor.id}
                className="bg-[#fafbfc] p-5 rounded-2xl border border-neutral-200 hover:border-amber-400 transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-extrabold text-sm text-[#282c3f] flex items-center gap-1.5">
                        {tailor.name}
                        <CheckCircle className="w-4 h-4 text-emerald-600 inline" />
                      </h4>
                      <span className="text-[11px] text-neutral-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-neutral-400" /> {tailor.location}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-[11px] font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {tailor.rating}
                    </span>
                  </div>

                  <div className="text-[11px] text-neutral-600 bg-white p-3 rounded-xl border space-y-1">
                    <div><strong>Specialty:</strong> {tailor.specialty}</div>
                    <div><strong>Turnaround:</strong> {tailor.turnaround}</div>
                    <div><strong>Experience:</strong> {tailor.experience}</div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedTailorForFit(tailor);
                    setSizeChartModalOpen(true);
                  }}
                  className="w-full py-2.5 bg-[#282c3f] hover:bg-black text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Scissors className="w-3.5 h-3.5 text-amber-400" /> Book Tailor Fitting (₹350)
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Wishlist Drawer Modal */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 space-y-5">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="font-extrabold text-lg text-[#282c3f] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#ff3f6c] fill-[#ff3f6c]" /> My Wishlist ({wishlist.length})
              </h3>
              <button onClick={() => setIsWishlistOpen(false)} className="p-1 hover:bg-neutral-100 rounded-full cursor-pointer">
                <X className="w-5 h-5 text-neutral-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3">
              {wishlist.length === 0 ? (
                <div className="text-center py-20 space-y-3 text-neutral-400">
                  <Heart className="w-12 h-12 mx-auto stroke-1 text-neutral-300" />
                  <p className="text-xs font-semibold text-neutral-600">Aapki Wishlist abhi khali hai</p>
                  <p className="text-[11px] text-neutral-400">Apne pasandida kapdon par Heart icon click karke yahan save karein.</p>
                </div>
              ) : (
                defaultCatalog
                  .filter((p) => wishlist.includes(p.id))
                  .map((product) => (
                    <div key={product.id} className="p-3 border rounded-2xl flex items-center gap-3 bg-neutral-50/50 hover:bg-white transition">
                      <img src={product.displayImage} alt={product.title} className="w-16 h-20 object-cover rounded-xl shrink-0" />
                      <div className="flex-1 min-w-0 space-y-1">
                        <span className="text-[10px] font-black uppercase text-[#ff3f6c]">{product.brand}</span>
                        <h4 className="font-bold text-xs text-[#282c3f] truncate">{product.title}</h4>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xs font-black text-[#282c3f]">₹{product.price}</span>
                          <span className="text-[10px] text-neutral-400 line-through">₹{product.originalPrice}</span>
                          <span className="text-[10px] font-bold text-[#ff905a]">{product.discount}</span>
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => {
                              addToCart(product, false);
                              toggleWishlist(product.id);
                            }}
                            className="px-3 py-1 bg-[#ff3f6c] hover:bg-[#e0355d] text-white text-[10px] font-bold rounded-lg transition cursor-pointer"
                          >
                            Move to Bag
                          </button>
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="text-neutral-400 hover:text-red-600 text-[10px] font-semibold transition cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </div>

            {wishlist.length > 0 && (
              <div className="border-t pt-4">
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="w-full py-3 bg-neutral-900 hover:bg-black text-white font-bold rounded-xl text-xs transition cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </div>
        </div>
      )}
{/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 space-y-5">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="font-extrabold text-lg text-[#282c3f] flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#ff3f6c]" /> Your Shopping Bag ({cart.length})
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="p-1 hover:bg-neutral-100 rounded-full cursor-pointer">
                <X className="w-5 h-5 text-neutral-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-neutral-400 text-xs">
                  Aapka shopping bag khali hai.
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="p-3.5 border rounded-2xl flex items-center justify-between bg-neutral-50/50">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-[#ff3f6c]">{item.product.brand}</span>
                      <h4 className="font-bold text-xs text-[#282c3f] line-clamp-1">{item.product.title}</h4>
                      <p className="text-xs text-neutral-600 font-mono">
                        ₹{item.product.price} {item.tailorAddon ? "+ ₹350 (Tailor Doorstep Alteration)" : ""}
                      </p>
                    </div>
                    <button
                      onClick={() => setCart((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-neutral-400 hover:text-red-600 text-xs font-bold p-1 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t pt-4 space-y-2.5">
                <div className="flex justify-between text-xs text-neutral-600">
                  <span>Bag Subtotal:</span>
                  <span className="font-mono font-bold">₹{subtotal}</span>
                </div>
                {tailorCost > 0 && (
                  <div className="flex justify-between text-xs text-amber-800 font-medium">
                    <span>Doorstep Tailor Fitting:</span>
                    <span className="font-mono font-bold">₹{tailorCost}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-black text-[#282c3f] border-t pt-2">
                  <span>Estimated Total:</span>
                  <span className="text-base text-[#ff3f6c] font-mono">₹{subtotal + tailorCost}</span>
                </div>
                <button
                  onClick={initiateCheckout}
                  className="w-full py-4 bg-[#ff3f6c] hover:bg-[#e0355d] text-white font-extrabold rounded-xl text-xs transition cursor-pointer shadow-md flex items-center justify-center gap-2 uppercase tracking-wider"
                >
                  <Receipt className="w-4 h-4" /> Proceed to Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Size Chart Modal */}
      {sizeChartModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 border border-neutral-200 shadow-2xl space-y-6 my-8 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-700 border border-amber-200">
                  <Scissors className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-neutral-900">Doorstep Tailor Fitting & Size Guide</h3>
                  <p className="text-xs text-neutral-500">
                    Assigned Master Tailor: <strong className="text-neutral-800">{selectedTailorForFit?.name || "Master Tailor"}</strong>
                  </p>
                </div>
              </div>
              <button onClick={() => setSizeChartModalOpen(false)} className="p-1.5 hover:bg-neutral-100 rounded-full cursor-pointer">
                <X className="w-5 h-5 text-neutral-500" />
              </button>
            </div>

            <div className="flex p-1 bg-neutral-100 rounded-2xl gap-1">
              <button
                type="button"
                onClick={() => setMeasurementType("standard")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  measurementType === "standard" ? "bg-white text-neutral-900 shadow-xs" : "text-neutral-500"
                }`}
              >
                Standard Ready Sizes (Inches)
              </button>
              <button
                type="button"
                onClick={() => setMeasurementType("custom")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  measurementType === "custom" ? "bg-white text-[#ff3f6c] shadow-xs" : "text-neutral-500"
                }`}
              >
                Custom Doorstep Measurement
              </button>
            </div>

            {measurementType === "standard" ? (
              <div className="space-y-4">
                <div className="overflow-x-auto rounded-2xl border border-neutral-200">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-neutral-100 text-neutral-700 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-3">Select</th>
                        <th className="p-3">Size</th>
                        <th className="p-3">Chest</th>
                        <th className="p-3">Waist</th>
                        <th className="p-3">Shoulder</th>
                        <th className="p-3">Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 font-medium">
                      {[
                        { s: "S (36)", c: '36"', w: '30"', sh: '16.5"', l: '40"' },
                        { s: "M (38)", c: '38"', w: '32"', sh: '17.2"', l: '41"' },
                        { s: "L (40)", c: '40"', w: '34"', sh: '18.0"', l: '42"' },
                        { s: "XL (42)", c: '42"', w: '36"', sh: '18.7"', l: '43"' },
                        { s: "XXL (44)", c: '44"', w: '38"', sh: '19.5"', l: '44"' }
                      ].map((row) => (
                        <tr
                          key={row.s}
                          onClick={() => setSelectedStandardSize(row.s)}
                          className={`cursor-pointer transition hover:bg-neutral-50 ${
                            selectedStandardSize === row.s ? "bg-pink-50 font-bold text-[#ff3f6c]" : ""
                          }`}
                        >
                          <td className="p-3">
                            <input
                              type="radio"
                              name="stdSize"
                              checked={selectedStandardSize === row.s}
                              onChange={() => setSelectedStandardSize(row.s)}
                              className="accent-[#ff3f6c]"
                            />
                          </td>
                          <td className="p-3 font-bold text-neutral-900">{row.s}</td>
                          <td className="p-3">{row.c}</td>
                          <td className="p-3">{row.w}</td>
                          <td className="p-3">{row.sh}</td>
                          <td className="p-3">{row.l}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Chest (Inches)</label>
                    <input
                      type="number"
                      value={customMeasurements.chest}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, chest: e.target.value })}
                      className="w-full px-3 py-2 border rounded-xl text-xs bg-neutral-50/50"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Waist (Inches)</label>
                    <input
                      type="number"
                      value={customMeasurements.waist}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, waist: e.target.value })}
                      className="w-full px-3 py-2 border rounded-xl text-xs bg-neutral-50/50"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Doorstep Visit Slot</label>
                    <select
                      value={customMeasurements.visitDate}
                      onChange={(e) => setCustomMeasurements({ ...customMeasurements, visitDate: e.target.value })}
                      className="w-full px-3 py-2 border rounded-xl text-xs bg-white"
                    >
                      <option>Tomorrow (10 AM - 1 PM)</option>
                      <option>Tomorrow (2 PM - 6 PM)</option>
                      <option>Day After Tomorrow (11 AM - 3 PM)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSizeChartModalOpen(false)}
                className="py-3 px-5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold rounded-xl text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!currentUser) {
                    setSizeChartModalOpen(false);
                    setPendingCheckout(true);
                    setAuthNotice("Tailor book karne ke liye pehle Login / Sign Up karein.");
                    setIsLoginView(true);
                    setAuthModalOpen(true);
                    return;
                  }

                  const tailorItem: any = {
                    id: "tailor-srv-" + Date.now(),
                    brand: "Master Atelier",
                    title: `Doorstep Fitting: ${selectedTailorForFit?.name || "Master Tailor"}`,
                    category: "Tailoring Service",
                    gender: "all",
                    price: 350,
                    originalPrice: 700,
                    discount: "50% OFF",
                    seasonMatch: "All",
                    undertoneMatch: "All",
                    displayImage: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&auto=format&fit=crop",
                    rating: 4.9,
                    ratingCount: 500,
                    fabric: `Slot: ${customMeasurements.visitDate} | Size: ${measurementType === "standard" ? selectedStandardSize : "Custom Measurement"}`
                  };

                  const bookingRecord = {
                    id: "BK-" + Date.now().toString().slice(-5),
                    tailorName: selectedTailorForFit?.name || "Master Tailor",
                    slot: customMeasurements.visitDate,
                    sizeSelected: measurementType === "standard" ? selectedStandardSize : `Chest: ${customMeasurements.chest}", Waist: ${customMeasurements.waist}"`,
                    amount: 350
                  };

                  setSavedBookings((prev) => [bookingRecord, ...prev]);
                  setCart((prev) => [...prev, { product: tailorItem, tailorAddon: false }]);
                  setSizeChartModalOpen(false);

                  setOrderId("MYN-ORD-" + Date.now().toString().slice(-6));
                  setOrderPlaced(false);
                  setCheckoutModalOpen(true);
                }}
                className="flex-1 py-3 bg-[#ff3f6c] hover:bg-[#e0355d] text-white font-extrabold rounded-xl text-xs transition cursor-pointer shadow-md flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Scissors className="w-4 h-4 text-white" /> Confirm Size & Book Doorstep Fitting
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 border border-neutral-200 shadow-2xl space-y-6 my-8 animate-in fade-in zoom-in-95 duration-200">
            {!orderPlaced ? (
              <>
                <div className="flex items-center justify-between border-b pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-pink-50 rounded-xl flex items-center justify-center text-[#ff3f6c] border border-pink-200">
                      <Receipt className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-black text-lg text-neutral-900">Billing & Checkout</h3>
                      <p className="text-xs text-neutral-500">Order ID: <span className="font-mono font-bold">{orderId}</span></p>
                    </div>
                  </div>
                  <button onClick={() => setCheckoutModalOpen(false)} className="p-1.5 hover:bg-neutral-100 rounded-full cursor-pointer">
                    <X className="w-5 h-5 text-neutral-500" />
                  </button>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setOrderPlaced(true); }} className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-[#ff3f6c]" /> Delivery & Measurement Address
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="enter your name"
                          value={shippingDetails.fullName}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, fullName: e.target.value })}
                          className="w-full px-3 py-2 border rounded-xl text-xs bg-neutral-50/50"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          placeholder="enter your phone number"
                          value={shippingDetails.phone}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, phone: e.target.value })}
                          className="w-full px-3 py-2 border rounded-xl text-xs bg-neutral-50/50"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Street Address</label>
                        <input
                          type="text"
                          required
                          placeholder="enter your address"
                          value={shippingDetails.address}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
                          className="w-full px-3 py-2 border rounded-xl text-xs bg-neutral-50/50"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-neutral-600 block mb-1">City / State</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Kolkata, West Bengal"
                          value={shippingDetails.city}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                          className="w-full px-3 py-2 border rounded-xl text-xs bg-neutral-50/50"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Pincode</label>
                        <input
                          type="text"
                          required
                          placeholder="enter your pincode"
                          value={shippingDetails.pincode}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, pincode: e.target.value })}
                          className="w-full px-3 py-2 border rounded-xl text-xs bg-neutral-50/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-2xl p-4 bg-neutral-50 space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-neutral-700 flex items-center justify-between">
                      <span>Item Tax Invoice Bill</span>
                      <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border">INV #{orderId.slice(-4)}</span>
                    </h4>

                    <div className="space-y-2 border-t pt-2 max-h-36 overflow-y-auto">
                      {cart.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-neutral-200/50">
                          <div>
                            <span className="font-bold text-neutral-900">{item.product.title}</span>
                            <span className="block text-[10px] text-neutral-500">{item.product.brand}</span>
                          </div>
                          <span className="font-mono font-bold text-neutral-900">₹{item.product.price + (item.tailorAddon ? 350 : 0)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1 pt-1 text-xs">
                      <div className="flex justify-between text-neutral-600">
                        <span>Items Subtotal:</span>
                        <span className="font-mono">₹{subtotal}</span>
                      </div>
                      {tailorCost > 0 && (
                        <div className="flex justify-between text-amber-800 font-medium">
                          <span>Doorstep Tailor Fitting Fee:</span>
                          <span className="font-mono">₹{tailorCost}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-neutral-600">
                        <span>GST (5%):</span>
                        <span className="font-mono">₹{gst}</span>
                      </div>
                      <div className="flex justify-between text-neutral-600">
                        <span>Platform Fee:</span>
                        <span className="font-mono">₹{platformFee}</span>
                      </div>
                      <div className="flex justify-between text-neutral-600">
                        <span>Doorstep Delivery:</span>
                        <span className="font-mono text-emerald-700 font-bold">{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                      </div>
                      <div className="flex justify-between text-sm font-black text-neutral-900 border-t border-neutral-300 pt-2">
                        <span>Total Grand Payable:</span>
                        <span className="text-base text-[#ff3f6c] font-mono">₹{grandTotal}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-wider text-neutral-600 block">Payment Method</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: "UPI", label: "UPI / QR", icon: "⚡" },
                        { id: "CARD", label: "Cards", icon: "💳" },
                        { id: "COD", label: "Cash / Pay on Trial", icon: "🤝" }
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setShippingDetails({ ...shippingDetails, paymentMethod: m.id })}
                          className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                            shippingDetails.paymentMethod === m.id
                              ? "bg-pink-50 border-[#ff3f6c] text-[#ff3f6c]"
                              : "bg-white border-neutral-200 text-neutral-700"
                          }`}
                        >
                          <span>{m.icon}</span>
                          <span>{m.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#ff3f6c] hover:bg-[#e0355d] text-white font-black rounded-2xl text-sm transition cursor-pointer shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider"
                  >
                    <CreditCard className="w-4 h-4" /> Pay & Confirm Order (₹{grandTotal})
                  </button>
                </form>
              </>
            ) : (
              <div className="space-y-6 text-center py-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8 stroke-3" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-neutral-900">Order Confirmed!</h3>
                  <p className="text-xs text-neutral-500 mt-1">Invoice Receipt generated for Order #{orderId}</p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex-1 py-3 bg-neutral-100 text-neutral-800 font-bold rounded-xl text-xs flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" /> Print Tax Bill
                  </button>
                  <button
                    type="button"
                    onClick={() => { setCheckoutModalOpen(false); setCart([]); }}
                    className="flex-1 py-3 bg-black text-white font-bold rounded-xl text-xs"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-neutral-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-base text-neutral-900">
                {isLoginView ? "Login to SmartShop" : "Create an Account"}
              </h3>
              <button onClick={() => setAuthModalOpen(false)} className="p-1 hover:bg-neutral-100 rounded-full cursor-pointer">
                <X className="w-4 h-4 text-neutral-500" />
              </button>
            </div>

            {authNotice && (
              <div className="p-3 bg-pink-50 border border-pink-200 text-[#ff3f6c] rounded-xl text-xs font-semibold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{authNotice}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {!isLoginView && (
                <div>
                  <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="enter your name"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl text-xs outline-none focus:border-[#ff3f6c]"
                  />
                </div>
              )}

              <div>
                <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Email or Phone Number</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your phone or email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-xs outline-none focus:border-[#ff3f6c]"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-xs outline-none focus:border-[#ff3f6c]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#ff3f6c] hover:bg-[#e0355d] text-white font-black rounded-xl text-xs transition cursor-pointer shadow-xs mt-1 uppercase tracking-wider"
              >
                {isLoginView ? "Login" : "Sign Up"}
              </button>
            </form>

            <div className="text-center text-xs text-neutral-500 pt-2 border-t">
              {isLoginView ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLoginView(!isLoginView)}
                className="font-bold text-[#ff3f6c] hover:underline cursor-pointer"
              >
                {isLoginView ? "Sign Up" : "Login"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Profile Modal */}
      {userProfileModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 border border-neutral-200 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 bg-pink-50 rounded-2xl flex items-center justify-center text-[#ff3f6c] font-black text-lg border border-pink-200">
                  {currentUser?.name?.[0] || "U"}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-neutral-900">{currentUser?.name}</h3>
                  <p className="text-xs text-neutral-500">{currentUser?.email} • Verified Customer</p>
                </div>
              </div>
              <button onClick={() => setUserProfileModalOpen(false)} className="p-1.5 hover:bg-neutral-100 rounded-full cursor-pointer">
                <X className="w-5 h-5 text-neutral-500" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-neutral-50 rounded-2xl border text-xs space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Default Delivery Address</span>
                <p className="font-semibold text-neutral-800">{shippingDetails.address || "No address saved yet"}</p>
                <p className="text-neutral-500">Contact: {shippingDetails.phone || "Not set"}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2 flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5 text-[#ff3f6c]" /> Booked Doorstep Tailor Services ({savedBookings.length})
                </h4>
                {savedBookings.length === 0 ? (
                  <div className="text-center py-6 bg-neutral-50 rounded-2xl border text-xs text-neutral-400">
                    Abhi koi active tailor booking nahi hai.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {savedBookings.map((b, idx) => (
                      <div key={idx} className="p-3 bg-white border rounded-xl text-xs space-y-1 shadow-2xs">
                        <div className="flex justify-between font-bold">
                          <span>{b.tailorName}</span>
                          <span className="text-emerald-700">Confirmed (₹{b.amount})</span>
                        </div>
                        <p className="text-neutral-500 text-[11px]">Slot: {b.slot}</p>
                        <p className="text-neutral-600 text-[11px]">Size: {b.sizeSelected}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2 border-t flex justify-between items-center">
              <button
                onClick={() => { setCurrentUser(null); setUserProfileModalOpen(false); }}
                className="text-xs text-red-600 font-bold hover:underline"
              >
                Sign Out
              </button>
              <button
                onClick={() => setUserProfileModalOpen(false)}
                className="py-2.5 px-6 bg-black text-white font-bold rounded-xl text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photo Picker Modal */}
      {photoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-neutral-200 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#ff3f6c]" />
                <h3 className="font-bold text-sm text-neutral-900">Upload Selfie for Matching</h3>
              </div>
              <button onClick={closePhotoModal} className="p-1 hover:bg-neutral-100 rounded-full cursor-pointer">
                <X className="w-4 h-4 text-neutral-500" />
              </button>
            </div>

            {!cameraActive ? (
              <div className="space-y-3">
                <p className="text-xs text-neutral-600">Choose an option to scan your skin undertone:</p>
                <button
                  type="button"
                  onClick={() => { setPhotoModalOpen(false); fileInputRef.current?.click(); }}
                  className="w-full py-3.5 px-4 bg-[#ff3f6c] hover:bg-[#e0355d] text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
                >
                  <Upload className="w-4 h-4" /> 1. Upload Photo
                </button>
                <button
                  type="button"
                  onClick={startCamera}
                  className="w-full py-3.5 px-4 bg-neutral-900 hover:bg-black text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
                >
                  <Camera className="w-4 h-4" /> 2. Take Selfie
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden bg-black aspect-4/3 flex items-center justify-center">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={captureCameraPhoto}
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Camera className="w-4 h-4" /> Capture Photo
                  </button>
                  <button
                    type="button"
                    onClick={closePhotoModal}
                    className="py-3 px-4 bg-neutral-200 text-neutral-800 font-semibold rounded-xl text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
