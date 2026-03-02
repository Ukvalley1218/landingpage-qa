import React, { useEffect, useState } from 'react'
import heroImg from '../assets/image.webp';

import { Award, BookOpen, Building2, Calendar, CheckCircle, Clock, FileText, Heart, IndianRupee, Target, TrendingUp, User, Users, Video, Plus, Sparkles, Mic, X, LucideStars, MessageCircle, CheckSquare, Shield, ArrowRight, Zap, CreditCard, Check, Lock, BadgeCheck, Users2, Building2Icon } from 'lucide-react';
import about from '../assets/about.webp'
import img1 from '../assets/img1.webp'
import img2 from '../assets/img2.webp'
import img3 from '../assets/img3.webp'
import logo from '../assets/logo.png';

import hero from '../assets/bghero.webp';
import a from '../assets/1.webp';
import b from '../assets/2.webp';
import d from '../assets/3.webp';

import { isValidPhoneNumber, parsePhoneNumberFromString } from "libphonenumber-js";
import { useNavigate } from 'react-router-dom';

function Consultation() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [openIndex, setOpenIndex] = useState(null);
  const [index, setIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
// Add these new states
const [product, setProduct] = useState(null);
const [productLoading, setProductLoading] = useState(true);
  const [currency, setCurrency] = useState("INR");
  const [symbol, setSymbol] = useState("₹");
  const [country, setCountry] = useState("India");

  const navigate = useNavigate()

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",   // ✅ NEW
    country: "",
    q1: "",
    q2: "",
    q3: "",
  });

  const [countryCodes, setCountryCodes] = useState([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("+91"); // Default India



  const items = Array(12).fill("Limited Time Offer");
const getPrice = () => {
  if (!product) return 0;
  switch (currency) {
    case "INR": return parseFloat(product.ebook_discount_inr) || parseFloat(product.ebook_inr) || 0;
    case "AED": return parseFloat(product.ebook_discount_aed) || parseFloat(product.ebook_aed) || 0;
    default:    return parseFloat(product.ebook_discount_usd) || parseFloat(product.ebook_usd) || 0;
  }
};

const getOriginalPrice = () => {
  if (!product) return 0;
  switch (currency) {
    case "INR": return parseFloat(product.ebook_inr) || 0;
    case "AED": return parseFloat(product.ebook_aed) || 0;
    default:    return parseFloat(product.ebook_usd) || 0;
  }
};

  const getCountryISO = (dialCode) => {
    const found = countryCodes.find(c => `+${c.phonecode}` === dialCode);
    return found?.iso || "IN"; // fallback
  };

useEffect(() => {
  const fetchProduct = async () => {
    try {
      setProductLoading(true);
      const res = await fetch("https://drmamatajain.valleyhoster.com/api/price/qa");
      const data = await res.json();
      if (data.status) {
        setProduct(data.product);
      }
    } catch (error) {
      console.error("Failed to fetch product pricing", error);
    } finally {
      setProductLoading(false);
    }
  };
  fetchProduct();
}, []);


  useEffect(() => {

    const fetchLocation = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();

        const ipCountryName = data.country_name?.trim() || "Other";

        let updatedCurrency = "USD";
        let updatedSymbol = "$";
        let updatedPricing = {};

        if (ipCountryName === "India") {
          updatedCurrency = "INR";
          updatedSymbol = "₹";
        } else if (
          ipCountryName === "United Arab Emirates" ||
          ipCountryName === "UAE" ||
          ipCountryName === "Dubai"
        ) {
          updatedCurrency = "AED";
          updatedSymbol = "د.إ";
        }

        setCountry(ipCountryName);
        setCurrency(updatedCurrency);
        setSymbol(updatedSymbol);

        setFormData(prev => ({
          ...prev,
          country: ipCountryName,
        }));

        console.log("IP Country:", ipCountryName);

      } catch (error) {
        setCountry("Other");
      }
    };
const loadScript = (src) => {
  return new Promise((resolve, reject) => {

    // already loaded
    const existingScript = document.querySelector(`script[src="${src}"]`);
    if (existingScript) {
      if (src.includes("stripe") && window.Stripe) {
        resolve(true);
      } else if (src.includes("razorpay") && window.Razorpay) {
        resolve(true);
      } else {
        existingScript.onload = () => resolve(true);
      }
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;

    script.onload = () => resolve(true);
    script.onerror = () => reject(false);

    document.body.appendChild(script);
  });
};
    const fetchCountryCodes = async () => {
      try {
        const res = await fetch("https://drmamatajain.valleyhoster.com/api/getCountryCode");
        const data = await res.json();
        setCountryCodes(data);
      } catch (error) {
        console.error("Failed to load country codes", error);
      }
    };

    fetchLocation();
    fetchCountryCodes();

  }, []); // ✅ EMPTY DEPENDENCY




  const handleChange = (e) => {
    const { name, value } = e.target;

    // Name & Company: allow only letters and spaces
    if (name === "name" || name === "company") {
      if (!/^[a-zA-Z\s]*$/.test(value)) return;
    }

    // Phone: allow only numbers
    if (name === "phone") {
      if (!/^\d*$/.test(value)) return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const { name, email, phone, company, q1, q2, q3 } = formData;

    /* ------------------ Basic Validation ------------------ */
    if (!name.trim()) return alert("Name is required");
    if (!email.trim()) return alert("Email is required");
    if (!phone.trim()) return alert("Phone number is required");
    if (!company.trim()) return alert("Company is required");

    if (!/^[a-zA-Z\s]{2,}$/.test(name)) {
      return alert("Name must contain only letters and spaces");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return alert("Please enter a valid email address");
    }

    /* ------------------ Phone Validation ------------------ */
    const fullNumber = selectedCountryCode + phone;
    const phoneObj = parsePhoneNumberFromString(fullNumber);

    if (!phoneObj || !phoneObj.isValid()) {
      return alert("Please enter a valid Contact number for your selected country.");
    }

    try {
      setLoading(true);



      /* ------------------ Create Payment ------------------ */
      const res = await fetch(
        "https://testingdrmamatajain.valleyhoster.com/api/createPayment_t3",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone_code: selectedCountryCode,
            mobile: phone,
            email,
            company,

            coupon_code: null,
            country,

            book_code: "qa",
            book_type: "consultancy",
book_amount: getPrice(),

            reference: "lp1",
            reason: "consultancy",

            questions: [
              q1, q2, q3
            ],

amount: getPrice(),
            currency: currency,
purpose: product?.name || "QA Consultation",
            service_type: "consultancy",
          }),
        }
      );

      const data = await res.json();
      console.log("📦 Payment API Response:", data);

      if (!data.success) {
        alert("Payment initiation failed!");
        return;
      }

      /* ================== RAZORPAY ================== */
      if (data.gateway === "razorpay") {
        const fullPhone = selectedCountryCode.replace("+", "") + phone;

        const options = {
          key: data.key,
          amount: data.amount,
          currency: data.currency,
name: product?.name || "QA Consultation",
          description: "Consultancy Payment",
          order_id: data.order_id,

          handler: async function (response) {
            try {
              const verifyRes = await fetch(
                "https://testingdrmamatajain.valleyhoster.com/api/verifyPayment_t3",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    gateway: "razorpay",
                    book_code: "qa",
                  }),
                }
              );
              console.log(verifyRes)
              const verifyData = await verifyRes.json();
              console.log(verifyData)
              if (!verifyData) {
                console.log(verifyData.error)
                return;
              }

              if (!verifyData.success) {
                alert("⚠️ Payment verification failed!");
                return;
              }

              navigate("/qa/success?gateway=razorpay");
            } catch (err) {
              alert("Payment verification error");
              console.error(err);
            }
          },

          prefill: {
            name,
            email,
            contact: fullPhone,
          },

          theme: { color: "#7B4BB6" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }

      /* ================== STRIPE ================== */
     else if (data.gateway === "stripe") {
  // Wait for Stripe to be ready
  const waitForStripe = () =>
    new Promise((resolve, reject) => {
      if (window.Stripe) return resolve(window.Stripe);
      let attempts = 0;
      const interval = setInterval(() => {
        attempts++;
        if (window.Stripe) {
          clearInterval(interval);
          resolve(window.Stripe);
        } else if (attempts > 20) {
          clearInterval(interval);
          reject(new Error("Stripe failed to load."));
        }
      }, 250);
    });

  try {
    const StripeConstructor = await waitForStripe();
    const stripe = StripeConstructor(data.key);
    const result = await stripe.redirectToCheckout({ sessionId: data.session_id });
    if (result.error) {
      alert("Stripe Payment Failed: " + result.error.message);
    }
  } catch (err) {
    alert(err.message);
  }
}
    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);

    }
  };
  // Replace the Stripe script loader in useEffect
useEffect(() => {
  if (!window.Razorpay) {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }

  if (!window.Stripe) {
    const stripeScript = document.createElement("script");
    stripeScript.src = "https://js.stripe.com/v3/";
    stripeScript.async = true;
    document.body.appendChild(stripeScript);
  }
}, []);



  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (isProcessing) return;

  // const { name, email, phone, company, q1, q2, q3 } = formData;

  //   // Trim values
  //   if (!name.trim()) return alert("Name is required");
  //   if (!email.trim()) return alert("Email is required");
  //   if (!phone.trim()) return alert("Phone number is required");
  //   if (!company.trim()) return alert("Company is required");

  //   // Name validation
  //   if (!/^[a-zA-Z\s]{2,}$/.test(name)) {
  //     return alert("Name must contain only letters and spaces");
  //   }

  //   // Email validation
  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   if (!emailRegex.test(email)) {
  //     return alert("Please enter a valid email address");
  //   }

  //    // phone number validation according to country ccode 
  //     const fullNumber = selectedCountryCode + formData.phone;

  //     const iso = getCountryISO(selectedCountryCode);

  //     // Parse & Validate
  //     const phoneObj = parsePhoneNumberFromString(fullNumber);

  //     if (!phoneObj || !phoneObj.isValid()) {
  //       alert("Please enter a valid Contact number for your selected country.");
  //       return;
  //     }

  //   // Questions validation
  //   if (q1.trim().length < 5) return alert("Question 1 is too short");
  //   if (q2.trim().length < 5) return alert("Question 2 is too short");
  //   if (q3.trim().length < 5) return alert("Question 3 is too short");


  //   try {
  //     setIsProcessing(true);

  //     // 1️⃣ Create Razorpay Order (Backend)
  //     const paymentRes = await fetch(
  //       "https://drmamatajain.valleyhoster.com/api/createPayment_t2",
  //       {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           name: formData.name,
  //           mobile: formData.phone,
  //           email: formData.email,
  //           address: formData.address,
  //           city: formData.city,
  //           state: formData.state,
  //           pincode: formData.pincode,
  //           phone_code: selectedCountryCode,
  //           coupon_code: discountPercent > 0 ? selectedCoupon?.coupon_code : null,
  //           country,
  //           form_country: formData.country,
  //           book_type: bookType,
  //           reason: "books",
  //           book_quantity: bookQuantities,
  //           book_code: "atoz",
  //           book_name: "The A To Z Of Dubai Real Estate Book",
  //           book_link:
  //             "https://drive.google.com/drive/folders/1DBla0u6dl3uXbX6KJ11UA5sUtc7fCjiB",
  //           book_amount: totalAmountToPay.totalDiscounted.toString(),
  //           currency,
  //           reference,
  //         }),
  //       }
  //     );

  //     const data = await paymentRes.json();

  //     if (!data.success || data.gateway !== "razorpay") {
  //       alert("Razorpay payment initiation failed!");
  //       return;
  //     }

  //     // 2️⃣ Open Razorpay Checkout
  //     const fullPhone =
  //       selectedCountryCode.replace("+", "") + formData.phone;

  //     const options = {
  //       key: data.key,
  //       amount: data.amount,
  //       currency: data.currency,
  //       name: "The A To Z Of Dubai Real Estate Book",
  //       description: "Book Purchase",
  //       order_id: data.order_id,

  //       handler: async function (response) {
  //         try {
  //           // 3️⃣ Verify Payment
  //           const verifyRes = await fetch(
  //             "https://drmamatajain.valleyhoster.com/api/verifyPayment_t2",
  //             {
  //               method: "POST",
  //               headers: { "Content-Type": "application/json" },
  //               body: JSON.stringify({
  //                 razorpay_order_id: response.razorpay_order_id,
  //                 razorpay_payment_id: response.razorpay_payment_id,
  //                 razorpay_signature: response.razorpay_signature,
  //                 gateway: "razorpay",
  //                 book_code: "atoz",
  //               }),
  //             }
  //           );

  //           const verifyData = await verifyRes.json();

  //           if (!verifyData.success) {
  //             alert("⚠️ Payment verification failed!");
  //             return;
  //           }

  //           // 4️⃣ Apply Coupon (optional)
  //           if (selectedCoupon) {
  //             await fetch(
  //               "https://drmamatajain.valleyhoster.com/api/applyCoupon",
  //               {
  //                 method: "POST",
  //                 headers: { "Content-Type": "application/json" },
  //                 body: JSON.stringify({
  //                   coupon_code: selectedCoupon.coupon_code,
  //                   email: formData.email,
  //                   mobile: formData.phone,
  //                 }),
  //               }
  //             );
  //           }

  //           // 5️⃣ Success Page
  //           navigate("/success?gateway=razorpay");
  //         } catch (err) {
  //           alert("Payment verification error");
  //           console.error(err);
  //         }
  //       },

  //       prefill: {
  //         name: formData.name,
  //         email: formData.email,
  //         contact: fullPhone,
  //       },

  //       theme: { color: "#7B4BB6" },
  //     };

  //     const rzp = new window.Razorpay(options);
  //     rzp.open();

  //   } catch (err) {
  //     console.error(err);
  //     alert("Payment failed. Please try again.");
  //   } finally {
  //     setIsProcessing(false);
  //   }
  // };



  const faqs = [
    {
      question: "How quickly will I get my answers?",
      answer:
        "You’ll get immediate access to the content once you purchase the book. The answers are clearly explained and structured, so you can quickly find insights without wasting time searching through complex theory."
    },
    {
      question: "Can I ask any type of question about Dubai real estate?",
      answer:
        "Yes. The book covers a wide range of Dubai real estate topics including investment strategies, market trends, risk assessment, and long-term planning. It is designed to address both practical and strategic questions relevant to investors."
    },
    {
      question: "What if I need more than 3 questions answered?",
      answer:
        "This book goes far beyond answering just a few questions. It provides comprehensive coverage of family office real estate investing, including strategy, governance, portfolio diversification, risk management, financing, tax optimization, and real-world case studies."
    },
    {
      question: "Are the answers personalized to my situation?",
      answer:
        "While the book does not offer one-on-one personalized advice, it presents flexible frameworks, real-world examples, and actionable insights that you can easily adapt to your specific financial goals, risk tolerance, and market focus."
    },
    {
      question: "Is this a one-time payment?",
      answer:
        "Yes. This is a one-time payment that gives you full access to the complete book with no subscriptions or hidden fees."
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept razorpay and stripe, making the purchase process simple and convenient."
    }
  ];


  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const links = [
    {
      id: 1,
      link: "About",
      src: "#about-book"
    },
    {
      id: 2,
      link: "Topics",
      src: "#topics"
    },
    {
      id: 3,
      link: "Book Session",
      src: "#session"
    },
    {
      id: 4,
      link: "FAQs",
      src: "#faqs"
    },


  ]

  const steps = [
    {
      number: 1,
      image: a,
      title: 'Submit your questions',
      description: 'Register quickly and set up your career profile to get personalized tool recommendations.'
    },
    {
      number: 2,
      image: b,
      title: 'Export Analysis',
      description: 'Practice interviews, score your resume, and take skill tests to sharpen your abilities.'
    },
    {
      number: 3,
      image: d,
      title: 'Get answers fast',
      description: 'Use your improved skills and confidence to succeed in interviews and secure your ideal role.'
    }
  ];

  const features = [
    {
      icon: User,
      title: 'Expert Guidance',
      description: 'Get insights from professionals who live and breathe Dubai real estate.'
    },
    {
      icon: Clock,
      title: 'Save Time',
      description: 'Skip hours of research — get clear answers from experts in 24 hours.'
    },
    {
      icon: Shield,
      title: 'Avoid Costly Mistakes',
      description: 'Make informed decisions and prevent expensive errors before you invest.'
    },
    {
      icon: TrendingUp,
      title: 'Maximize Returns',
      description: 'Learn insider strategies to get the best ROI on your Dubai property'
    }
  ];

  const questions = [
    { id: 1, text: 'Which area in Dubai suits my budget and lifestyle?' },
    { id: 2, text: 'What are the investment returns for short-term rentals in Dubai?' },
    { id: 3, text: 'What are the legal steps for foreigners buying property in Dubai?' },
    { id: 4, text: 'How much downpayment do I need to buy property in Dubai?' },
    { id: 5, text: 'What are the ongoing costs of owning property in Dubai?' },
    { id: 6, text: 'Is it better to buy off-plan or ready property in Dubai?' },
    { id: 7, text: 'Which areas have the best rental yields in Dubai?' },
    { id: 8, text: 'Can I get a mortgage as a foreigner in Dubai?' },
    { id: 9, text: 'What are the visa benefits of buying property in Dubai?' },
    { id: 10, text: 'How is the resale market for properties in Downtown Dubai?' }
  ];

  const features1 = [
    'Ask any 3 questions about Dubai real estate',
    'Expert answers within 24 hours',
    'Personalized to your situation',
    'Clear, actionable insights',
    'No hidden charges',
    'Email support included'
  ];

  const testimonials = [
    {
      text:
        "I was confused about which area to invest in. The expert answers helped me make a confident decision. Best ₹999 I ever spent!",
      name: "Ashish Kapoor",
      avatar: "https://i.pravatar.cc/80?img=11",
      rating: 5,
    },
    {
      text:
        "Clear, detailed answers within 24 hours. They explained the entire buying process and legal requirements. Highly recommend!",
      name: "Dhiraj Chaudhari",
      avatar: "https://i.pravatar.cc/80?img=32",
      rating: 5,
    },
    {
      text:
        "I got answers about mortgage options. The guidance was spot on and saved me from costly mistakes.",
      name: "Parvin Varma",
      avatar: "https://i.pravatar.cc/80?img=45",
      rating: 5,
    },
    {
      text:
        "Very professional and precise advice. It gave me clarity before making my first Dubai property investment.",
      name: "Sarah Khan",
      avatar: "https://i.pravatar.cc/80?img=48",
      rating: 5,
    },
  ];

  const itemsPerView = () => {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const next = () => {
    setIndex((prev) =>
      prev + itemsPerView() >= testimonials.length ? 0 : prev + itemsPerView()
    );
  };

  const prev = () => {
    setIndex((prev) =>
      prev - itemsPerView() < 0
        ? Math.max(testimonials.length - itemsPerView(), 0)
        : prev - itemsPerView()
    );
  };




  return (
    <div className='min-h-screen'>
      {/* hero */}
      <section className="w-full bg-white pt-0 pb-0 lg:pb-16 overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${hero})` }}>
        <div className="w-full overflow-hidden bg-[#FFB800] border-b ">
          <div className="flex whitespace-nowrap animate-marqueeLTR">
            {items.map((text, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-6 py-3 text-sm md:text-[18px] font-semibold text-[#0B3A88]"
              >
                <span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.6641 4.66699H14.6641V8.66699" stroke="#183C59" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M14.6693 4.66699L9.0026 10.3337L5.66927 7.00033L1.33594 11.3337" stroke="#183C59" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center pt-16 gap-10">

          {/* LEFT (60%) */}
          {/* LEFT (Content) */}
          <div className="w-full lg:w-[70%] text-white">

            {/* Pill Badge */}
            <span className="inline-flex items-center gap-2 border border-[#FFFFFF33] px-4 py-3 rounded-full bg-[#FFFFFF1A] text-[#FFFFFF] backdrop-blur-md text-sm font-medium mb-2">
              <span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_8253_1545)">
                  <path d="M10.6641 4.66699H14.6641V8.66699" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M14.6693 4.66699L9.0026 10.3337L5.66927 7.00033L1.33594 11.3337" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                  <clipPath id="clip0_8253_1545">
                    <rect width="16" height="16" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              </span> Limited Time Offer
            </span>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-[50px] font-extrabold leading-tight mt-4">
              Get Expert Answers to Your
              <br />
              <span className="text-[#FFC400]">Dubai Real Estate Questions</span>
              <br />
              Just <span className="text-[#FFC400]">₹999</span>
            </h1>

            {/* Sub Text */}
            <p className="mt-6 text-lg md:text-[18px] text-white/90 max-w-2xl leading-relaxed">
              Ask any three personalized questions about buying, investing, renting,
              or procedures in Dubai for just <span className="font-semibold text-[#FFC400]">₹999</span>
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => setShowModal(true)}
                className="group relative overflow-hidden bg-[#FFB800] text-black
               px-8 py-4 rounded-md font-semibold shadow-lg
               transition hover:brightness-95
               shine-btn"
              >
                <span className="relative flex items-center">

                  {/* LEFT ARROW (hidden by default, shows on hover) */}
                  <span
                    className="absolute left-0 opacity-0 -translate-x-3
                   transition-all duration-300 ease-out
                   group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    »
                  </span>

                  {/* TEXT */}
                  <span
                    className="transition-all duration-300 ease-out
                   group-hover:translate-x-4"
                  >
                    Ask Me Your Questions
                  </span>

                  {/* RIGHT ARROW (visible by default, hides on hover) */}
                  <span
                    className="ml-2 opacity-100 translate-x-0
                   transition-all duration-300 ease-out
                   group-hover:opacity-0 group-hover:translate-x-3"
                  >
                    »
                  </span>

                </span>
              </button>

            </div>
            {/* <button
                className="border border-white/60 text-white px-8 py-4 rounded-md font-medium hover:bg-white/10 transition"
              >
                Learn More
              </button> */}

            {/* Trust Points */}
            <div className="mt-10 flex flex-wrap gap-8 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 flex items-center justify-center rounded-full  text-[18px] font-bold"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_8253_1559)">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#FFB800" stroke-width="2.08478" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M9 12L11 14L15 10" stroke="#FFB800" stroke-width="2.08478" stroke-linecap="round" stroke-linejoin="round" />
                  </g>
                  <defs>
                    <clipPath id="clip0_8253_1559">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                </span>
                24-Hour Response
              </div>

              <div className="flex items-center gap-2">
                <span className="w-5 h-5 flex items-center justify-center rounded-full  text-[18px] font-bold"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_8253_1559)">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#FFB800" stroke-width="2.08478" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M9 12L11 14L15 10" stroke="#FFB800" stroke-width="2.08478" stroke-linecap="round" stroke-linejoin="round" />
                  </g>
                  <defs>
                    <clipPath id="clip0_8253_1559">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                </span>
                Expert Insights
              </div>

              <div className="flex items-center gap-2">
                <span className="w-5 h-5 flex items-center justify-center rounded-full  text-[18px] font-bold"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_8253_1559)">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#FFB800" stroke-width="2.08478" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M9 12L11 14L15 10" stroke="#FFB800" stroke-width="2.08478" stroke-linecap="round" stroke-linejoin="round" />
                  </g>
                  <defs>
                    <clipPath id="clip0_8253_1559">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                </span>
                No Hidden Charges
              </div>
            </div>

          </div>


          {/* RIGHT (40%) */}
          <div className="w-full lg:w-[30%] flex justify-center lg:justify-end">
            <img
              src={heroImg}
              alt="Dr. Mamata Jain"
              className="w-full max-w-md lg:w-[700px] lg:mb-[-65px]"
            />
          </div>

        </div>
      </section>

      {/* how this works  */}
      <div className="lg:min-h-screen bg-gray-50 flex items-center justify-center p-8">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#08368B] mb-4">
              How It Works
            </h1>
            <p className="text-[#0A2540B2] text-[20px]">
              Get expert answers to your Dubai real estate questions in three simple steps
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center">
                {/* Number Badge */}
                <div className="w-16 h-16 bg-gradient-to-br from-[#06378D] to-[#008CFF] rounded-full flex items-center justify-center ">
                  <span className="text-white text-2xl font-bold">
                    {step.number}
                  </span>
                </div>

                {/* Card */}
                <div className="p-8 w-full flex flex-col items-center text-center">
                  {/* Image Container */}
                  <div className="mb-6 w-full h-full flex items-center justify-center">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* why choose our service  */}
      <div id='topics' className=" bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#08368B] mb-3 sm:mb-4">
              Why Choose Our Service ?
            </h1>
            <p className="text-[#0A2540B2] text-base sm:text-[20px] max-w-3xl mx-auto px-4">
              Get expert guidance from professionals who understand the Dubai property market inside-out
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8 hover:shadow-md transition-shadow duration-300"
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#06378D] to-[#008CFF] rounded-2xl flex items-center justify-center">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>


      {/* about  */}
      <div id='about-book' className="lg:min-h-screen bg--white flex items-center justify-center p-8">
        <div className="max-w-6xl w-full">


          {/* Main Content Card */}
          <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Column - Value Content */}
              <div className="text-white space-y-6 md:flex md:flex-col md:items-center md:text-center lg:items-start lg:text-left">
                {/* Heading */}
                <h2 className="text-3xl md:text-[30px] font-bold leading-tight">
                  The Value You Get
                </h2>

                {/* Description */}
                <p className="text-[#FFFFFF] text-[20px] leading-relaxed max-w-xl">
                  For just <span className="font-semibold text-[#FFC400]">₹999</span>, you get clarity and confidence
                  without spending thousands on traditional consultations. Make informed
                  decisions backed by expert knowledge.
                </p>

                {/* Feature Pills */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl justify-center">

                  {/* Item 1 */}
                  <div className="flex items-center gap-3 bg-white text-black backdrop-blur-md rounded-full px-5 py-2">
                    <svg width="40" height="40" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="45" height="45" rx="22.5" fill="url(#paint0_linear_8253_1330)" />
                      <g clip-path="url(#clip0_8253_1330)">
                        <path opacity="0.2" d="M24.5 22.499C24.5004 22.6635 24.459 22.8254 24.3796 22.9695C24.3003 23.1136 24.1855 23.2352 24.0462 23.3227L13.0225 30.3415C12.8737 30.4369 12.7021 30.4907 12.5254 30.4972C12.3488 30.5038 12.1737 30.4629 12.0182 30.3788C11.8627 30.2947 11.7327 30.1705 11.6415 30.019C11.5504 29.8676 11.5015 29.6945 11.5 29.5177V15.4802C11.5015 15.3035 11.5504 15.1304 11.6415 14.9789C11.7327 14.8275 11.8627 14.7032 12.0182 14.6191C12.1737 14.535 12.3488 14.4941 12.5254 14.5007C12.7021 14.5072 12.8737 14.561 13.0225 14.6565L24.0462 21.6752C24.1855 21.7628 24.3003 21.8843 24.3796 22.0284C24.459 22.1725 24.5004 22.3344 24.5 22.499ZM37.0462 21.6752L26.0225 14.6565C25.8737 14.561 25.7021 14.5072 25.5254 14.5007C25.3488 14.4941 25.1737 14.535 25.0182 14.6191C24.8627 14.7032 24.7327 14.8275 24.6415 14.9789C24.5504 15.1304 24.5015 15.3035 24.5 15.4802V29.5177C24.5015 29.6945 24.5504 29.8676 24.6415 30.019C24.7327 30.1705 24.8627 30.2947 25.0182 30.3788C25.1737 30.4629 25.3488 30.5038 25.5254 30.4972C25.7021 30.4907 25.8737 30.4369 26.0225 30.3415L37.0462 23.3227C37.1851 23.2348 37.2995 23.1131 37.3788 22.9691C37.4581 22.8251 37.4997 22.6634 37.4997 22.499C37.4997 22.3346 37.4581 22.1728 37.3788 22.0288C37.2995 21.8848 37.1851 21.7632 37.0462 21.6752Z" fill="white" />
                        <path d="M37.5838 20.8332L26.56 13.8132C26.26 13.6214 25.9141 13.5137 25.5582 13.5012C25.2024 13.4888 24.8498 13.5721 24.5371 13.7425C24.2245 13.9128 23.9633 14.164 23.7809 14.4698C23.5984 14.7755 23.5014 15.1246 23.5 15.4807V20.1432L13.56 13.8132C13.26 13.6214 12.9141 13.5137 12.5582 13.5012C12.2024 13.4888 11.8498 13.5721 11.5371 13.7425C11.2245 13.9128 10.9633 14.164 10.7809 14.4698C10.5984 14.7755 10.5014 15.1246 10.5 15.4807V29.5207C10.5018 29.8766 10.5991 30.2254 10.7816 30.531C10.9641 30.8365 11.2253 31.0875 11.5378 31.2577C11.8503 31.428 12.2027 31.5114 12.5584 31.4992C12.9141 31.4869 13.2599 31.3795 13.56 31.1882L23.5 24.8582V29.5207C23.5019 29.8766 23.5991 30.2254 23.7816 30.531C23.9641 30.8365 24.2253 31.0875 24.5378 31.2577C24.8503 31.428 25.2027 31.5114 25.5584 31.4992C25.9141 31.4869 26.2599 31.3795 26.56 31.1882L37.5838 24.1682C37.8646 23.9899 38.0959 23.7436 38.2561 23.4521C38.4164 23.1606 38.5004 22.8333 38.5004 22.5007C38.5004 22.168 38.4164 21.8408 38.2561 21.5493C38.0959 21.2578 37.8646 21.0114 37.5838 20.8332ZM12.5 29.4932V15.5094L23.4775 22.5007L12.5 29.4932ZM25.5 29.4932V15.5094L36.4775 22.5007L25.5 29.4932Z" fill="white" />
                      </g>
                      <defs>
                        <linearGradient id="paint0_linear_8253_1330" x1="22.5" y1="-2.7631e-07" x2="27.0818" y2="41.7594" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#06378D" />
                          <stop offset="1" stop-color="#008CFF" />
                        </linearGradient>
                        <clipPath id="clip0_8253_1330">
                          <rect width="32" height="32" fill="white" transform="translate(6.5 6.5)" />
                        </clipPath>
                      </defs>
                    </svg>

                    <span className="text-sm">Personalised answers</span>
                  </div>

                  {/* Item 2 */}
                  <div className="flex items-center gap-3 bg-white text-black backdrop-blur-md rounded-full px-5 py-2">
                    <svg width="40" height="40" viewBox="0 0 45 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="45" height="45" rx="22.5" fill="url(#paint0_linear_8253_1336)" />
                      <path opacity="0.2" d="M23.5 22.5L13.5 32.5V12.5L23.5 22.5Z" fill="white" />
                      <path d="M24.2075 21.7923L14.2075 11.7923C14.0676 11.6523 13.8894 11.5569 13.6953 11.5183C13.5012 11.4796 13.3 11.4994 13.1172 11.5752C12.9344 11.6509 12.7782 11.7792 12.6683 11.9438C12.5584 12.1084 12.4998 12.3019 12.5 12.4998V32.4998C12.4998 32.6977 12.5584 32.8912 12.6683 33.0558C12.7782 33.2204 12.9344 33.3487 13.1172 33.4244C13.3 33.5002 13.5012 33.52 13.6953 33.4813C13.8894 33.4427 14.0676 33.3473 14.2075 33.2073L24.2075 23.2073C24.3005 23.1144 24.3742 23.0041 24.4246 22.8828C24.4749 22.7614 24.5008 22.6312 24.5008 22.4998C24.5008 22.3684 24.4749 22.2383 24.4246 22.1169C24.3742 21.9955 24.3005 21.8852 24.2075 21.7923ZM14.5 30.0861V14.9136L22.0863 22.4998L14.5 30.0861ZM34.2075 23.2111L24.2075 33.2111C24.0199 33.3987 23.7654 33.5041 23.5 33.5041C23.2346 33.5041 22.9801 33.3987 22.7925 33.2111C22.6049 33.0234 22.4994 32.7689 22.4994 32.5036C22.4994 32.2382 22.6049 31.9837 22.7925 31.7961L32.0863 22.4998L22.7925 13.2073C22.6049 13.0197 22.4994 12.7652 22.4994 12.4998C22.4994 12.2344 22.6049 11.98 22.7925 11.7923C22.9801 11.6047 23.2346 11.4993 23.5 11.4993C23.7654 11.4993 24.0199 11.6047 24.2075 11.7923L34.2075 21.7923C34.3005 21.8852 34.3742 21.9955 34.4246 22.1169C34.4749 22.2383 34.5008 22.3684 34.5008 22.4998C34.5008 22.6312 34.4749 22.7614 34.4246 22.8828C34.3742 23.0041 34.3005 23.1144 34.2075 23.2073V23.2111Z" fill="white" />
                      <defs>
                        <linearGradient id="paint0_linear_8253_1336" x1="22.5" y1="-2.7631e-07" x2="27.0818" y2="41.7594" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#06378D" />
                          <stop offset="1" stop-color="#008CFF" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <span className="text-sm">Actionable Insights</span>
                  </div>

                  {/* Item 3 */}
                  <div className="flex items-center gap-3 bg-white text-black backdrop-blur-md rounded-full px-5 py-2">
                    <svg width="40" height="40" viewBox="0 0 45 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clip-path="url(#clip0_8253_1343)">
                        <rect x="-1" width="46" height="46" rx="23" fill="url(#paint0_linear_8253_1343)" />
                        <path opacity="0.2" d="M34 15V33H10V13H32C32.5304 13 33.0391 13.2107 33.4142 13.5858C33.7893 13.9609 34 14.4696 34 15Z" fill="white" />
                        <path d="M35 33C35 33.2652 34.8946 33.5196 34.7071 33.7071C34.5196 33.8946 34.2652 34 34 34H10C9.73478 34 9.48043 33.8946 9.29289 33.7071C9.10536 33.5196 9 33.2652 9 33V13C9 12.7348 9.10536 12.4804 9.29289 12.2929C9.48043 12.1054 9.73478 12 10 12C10.2652 12 10.5196 12.1054 10.7071 12.2929C10.8946 12.4804 11 12.7348 11 13V26.5863L17.2925 20.2925C17.3854 20.1995 17.4957 20.1258 17.6171 20.0754C17.7385 20.0251 17.8686 19.9992 18 19.9992C18.1314 19.9992 18.2615 20.0251 18.3829 20.0754C18.5043 20.1258 18.6146 20.1995 18.7075 20.2925L22 23.5863L28.5863 17H26C25.7348 17 25.4804 16.8946 25.2929 16.7071C25.1054 16.5196 25 16.2652 25 16C25 15.7348 25.1054 15.4804 25.2929 15.2929C25.4804 15.1054 25.7348 15 26 15H31C31.2652 15 31.5196 15.1054 31.7071 15.2929C31.8946 15.4804 32 15.7348 32 16V21C32 21.2652 31.8946 21.5196 31.7071 21.7071C31.5196 21.8946 31.2652 22 31 22C30.7348 22 30.4804 21.8946 30.2929 21.7071C30.1054 21.5196 30 21.2652 30 21V18.4137L22.7075 25.7075C22.6146 25.8005 22.5043 25.8742 22.3829 25.9246C22.2615 25.9749 22.1314 26.0008 22 26.0008C21.8686 26.0008 21.7385 25.9749 21.6171 25.9246C21.4957 25.8742 21.3854 25.8005 21.2925 25.7075L18 22.4137L11 29.4137V32H34C34.2652 32 34.5196 32.1054 34.7071 32.2929C34.8946 32.4804 35 32.7348 35 33Z" fill="white" />
                      </g>
                      <defs>
                        <linearGradient id="paint0_linear_8253_1343" x1="22" y1="-2.8245e-07" x2="26.6836" y2="42.6874" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#06378D" />
                          <stop offset="1" stop-color="#008CFF" />
                        </linearGradient>
                        <clipPath id="clip0_8253_1343">
                          <rect width="45" height="46" rx="17" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>

                    <span className="text-sm">Expert Verification</span>
                  </div>

                  {/* Item 4 */}
                  <div className="flex items-center gap-3 bg-white text-black backdrop-blur-md rounded-full px-5 py-2">
                    <svg width="40" height="40" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="45" height="45" rx="22.5" fill="url(#paint0_linear_8253_1350)" />
                      <path opacity="0.2" d="M34.5 22.5C34.5 24.8734 33.7962 27.1935 32.4776 29.1668C31.1591 31.1402 29.2849 32.6783 27.0922 33.5866C24.8995 34.4948 22.4867 34.7324 20.1589 34.2694C17.8312 33.8064 15.693 32.6635 14.0147 30.9853C12.3365 29.3071 11.1936 27.1689 10.7306 24.8411C10.2676 22.5133 10.5052 20.1005 11.4135 17.9078C12.3217 15.7151 13.8598 13.8409 15.8332 12.5224C17.8066 11.2038 20.1266 10.5 22.5 10.5C25.6826 10.5 28.7348 11.7643 30.9853 14.0147C33.2357 16.2652 34.5 19.3174 34.5 22.5Z" fill="white" />
                      <path d="M22.5 9.5C19.9288 9.5 17.4154 10.2624 15.2776 11.6909C13.1398 13.1194 11.4735 15.1497 10.4896 17.5251C9.50563 19.9006 9.24819 22.5144 9.7498 25.0362C10.2514 27.5579 11.4895 29.8743 13.3076 31.6924C15.1257 33.5105 17.4421 34.7486 19.9638 35.2502C22.4856 35.7518 25.0995 35.4944 27.4749 34.5104C29.8503 33.5265 31.8807 31.8603 33.3091 29.7224C34.7376 27.5846 35.5 25.0712 35.5 22.5C35.4964 19.0533 34.1256 15.7488 31.6884 13.3116C29.2512 10.8744 25.9467 9.50364 22.5 9.5ZM22.5 33.5C20.3244 33.5 18.1977 32.8549 16.3887 31.6462C14.5798 30.4375 13.1699 28.7195 12.3373 26.7095C11.5048 24.6995 11.2869 22.4878 11.7114 20.354C12.1358 18.2202 13.1835 16.2602 14.7218 14.7218C16.2602 13.1834 18.2202 12.1358 20.354 11.7114C22.4878 11.2869 24.6995 11.5048 26.7095 12.3373C28.7195 13.1699 30.4375 14.5798 31.6462 16.3887C32.8549 18.1977 33.5 20.3244 33.5 22.5C33.4967 25.4164 32.3367 28.2123 30.2745 30.2745C28.2123 32.3367 25.4164 33.4967 22.5 33.5ZM30.5 22.5C30.5 22.7652 30.3946 23.0196 30.2071 23.2071C30.0196 23.3946 29.7652 23.5 29.5 23.5H22.5C22.2348 23.5 21.9804 23.3946 21.7929 23.2071C21.6054 23.0196 21.5 22.7652 21.5 22.5V15.5C21.5 15.2348 21.6054 14.9804 21.7929 14.7929C21.9804 14.6054 22.2348 14.5 22.5 14.5C22.7652 14.5 23.0196 14.6054 23.2071 14.7929C23.3946 14.9804 23.5 15.2348 23.5 15.5V21.5H29.5C29.7652 21.5 30.0196 21.6054 30.2071 21.7929C30.3946 21.9804 30.5 22.2348 30.5 22.5Z" fill="white" />
                      <defs>
                        <linearGradient id="paint0_linear_8253_1350" x1="22.5" y1="-2.7631e-07" x2="27.0818" y2="41.7594" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#06378D" />
                          <stop offset="1" stop-color="#008CFF" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <span className="text-sm">24-Hour Turnaround</span>
                  </div>

                </div>

                {/* CTA */}
                <div className="mt-6 md:mt-8">
                  <button
                    onClick={() => setShowModal(true)}
                    className="group relative overflow-hidden bg-[#FFB800] text-black
               px-8 py-4 rounded-md font-semibold shadow-lg
               transition hover:brightness-95
               shine-btn"
                  >
                    <span className="relative flex items-center">

                      {/* LEFT ARROW (hidden by default, shows on hover) */}
                      <span
                        className="absolute left-0 opacity-0 -translate-x-3
                   transition-all duration-300 ease-out
                   group-hover:opacity-100 group-hover:translate-x-0"
                      >
                        »
                      </span>

                      {/* TEXT */}
                      <span
                        className="transition-all duration-300 ease-out
                   group-hover:translate-x-4"
                      >
                        Ask Me Your Questions
                      </span>

                      {/* RIGHT ARROW (visible by default, hides on hover) */}
                      <span
                        className="ml-2 opacity-100 translate-x-0
                   transition-all duration-300 ease-out
                   group-hover:opacity-0 group-hover:translate-x-3"
                      >
                        »
                      </span>

                    </span>
                  </button>
                </div>

              </div>


              {/* Right Column - Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-md">
                    <img
                      src={about}
                      alt="Dr. Mamata Dhiraj Jain with awards and achievements"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-400 rounded-full opacity-20 -z-10"></div>
                  <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-300 rounded-full opacity-20 -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* need inpiration */}
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            {/* Badge */}
            <div className="inline-block mb-4 sm:mb-6">
              <span className="bg-blue-100 text-blue-900 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium">
                Need Inspiration?
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-blue-900 mb-3 sm:mb-4">
              Sample Questions You Can Ask
            </h1>

            {/* Subtitle */}
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
              Here are some examples to help you think about what matters most to you
            </p>
          </div>

          {/* Questions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-8 sm:mb-12">
            {questions.map((question) => (
              <div
                key={question.id}
                className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-300 flex items-center gap-3 sm:gap-4"
              >
                {/* Number Badge */}
                <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-amber-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm sm:text-base font-bold">
                    {question.id}
                  </span>
                </div>

                {/* Question Text */}
                <p className="text-gray-700 text-sm sm:text-base font-medium leading-relaxed">
                  {question.text}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex justify-center">
            <button
              onClick={() => setShowModal(true)}
              className="group relative overflow-hidden bg-[#FFB800] text-black
               px-8 py-4 rounded-md font-semibold shadow-lg
               transition hover:brightness-95
               shine-btn"
            >
              <span className="relative flex items-center">

                {/* LEFT ARROW (hidden by default, shows on hover) */}
                <span
                  className="absolute left-0 opacity-0 -translate-x-3
                   transition-all duration-300 ease-out
                   group-hover:opacity-100 group-hover:translate-x-0"
                >
                  »
                </span>

                {/* TEXT */}
                <span
                  className="transition-all duration-300 ease-out
                   group-hover:translate-x-4"
                >
                  Ask Me Your Questions
                </span>

                {/* RIGHT ARROW (visible by default, hides on hover) */}
                <span
                  className="ml-2 opacity-100 translate-x-0
                   transition-all duration-300 ease-out
                   group-hover:opacity-0 group-hover:translate-x-3"
                >
                  »
                </span>

              </span>
            </button>
            {/* <button className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg transition-colors duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl">
              Ask Me Your Questions
              <ArrowRight className="w-5 h-5" />
            </button> */}
          </div>
        </div>
      </div>

      {/* professional  */}

      <section className="w-full py-16 px-6 sm:px-10 lg:px-20 bg-white">

        {/* Section Title */}
        <h2 className="text-center text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#08368B] mb-14">
          Professional Recognition & Achievements
        </h2>

        {/* === Achievements Grid === */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-10 mb-16">

          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src={img1} alt="Published Author" className="w-full  object-cover" />

          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src={img2} alt="Award Winner" className="w-full object-cover" />

          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img src={img3} alt="Speaker & Host" className="w-full  object-cover" />

          </div>

        </div>



        {/* === Expertise Cards === */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-10">

          {/* Expertise Card */}
          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] p-3 rounded-full flex items-center justify-center">
                <TrendingUp className="text-white w-6 h-6" />
              </div>
            </div>
            <h3 className="font-semibold text-lg">Real Estate Leadership</h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Managing Director of 1XL Infra & Real Estate Development LLC,
              leading eco-friendly development in Dubai.
            </p>
          </div>

          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] p-3 rounded-full flex items-center justify-center">
                <LucideStars className="text-white w-6 h-6" />
              </div>
            </div>
            <h3 className="font-semibold text-lg">PhD Expertise</h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Doctorate in FDI and Property Market Evolution, specializing in global
              real estate trends and investment strategies.
            </p>
          </div>

          {/* Expertise Card */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-gradient-to-br from-[#06378D] to-[#008CFF] p-3 rounded-full flex items-center justify-center">
                <Users className="text-white w-6 h-6" />
              </div>
            </div>
            <h3 className="font-semibold text-lg">Community Impact</h3>

            <p className="text-gray-600 text-sm leading-relaxed">
              Founder of Jainam Jivika Foundation, impacting 500+ lives through
              education, healthcare, and empowerment.
            </p>
          </div>

        </div>
      </section>

      <div id='session' className="lg:min-h-screen bg-gradient-to-br from-[#06378D]  to-[#008CFF] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-8 lg:py-12">
        <div className="max-w-5xl w-full">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-white mb-3 sm:mb-8">
              Simple, Transparent Pricing
            </h1>
            <p className="text-[#FFFFFFE5] text-base sm:text-[20px]">
              Get clarity and confidence without spending thousands on consultations
            </p>
          </div>

          {/* Pricing Card */}
          <div className="relative bg-[#FFFFFF1A] rounded-3xl border-2 border-[#FFB800] p-6 sm:p-10 lg:p-12 shadow-2xl">
            {/* Most Popular Badge */}
            <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
              <span className="bg-[#FFB800] text-gray-900 px-4 sm:px-5 py-2 rounded-full text-[9px] sm:text-sm font-bold shadow-lg">
                Most Popular
              </span>
            </div>

            {/* Price */}
            <div className="text-center mb-8 sm:mb-10">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#FFB800] mb-2 sm:mb-3">
                ₹999
              </div>
              <p className="text-blue-100 text-base sm:text-lg">
                One-time payment
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
              {features1.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 bg-[#FFB800] rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" strokeWidth={3} />
                  </div>
                  <span className="text-white text-sm sm:text-base leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="text-center mb-6 sm:mb-8">
              <button
                onClick={() => setShowModal(true)}
                className="group relative overflow-hidden bg-[#FFB800] text-black
               px-8 py-4 rounded-md font-semibold shadow-lg
               transition hover:brightness-95
               shine-btn"
              >
                <span className="relative flex items-center">

                  {/* LEFT ARROW (hidden by default, shows on hover) */}
                  <span
                    className="absolute left-0 opacity-0 -translate-x-3
                   transition-all duration-300 ease-out
                   group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    »
                  </span>

                  {/* TEXT */}
                  <span
                    className="transition-all duration-300 ease-out
                   group-hover:translate-x-4"
                  >
                    Ask Me Your Questions
                  </span>

                  {/* RIGHT ARROW (visible by default, hides on hover) */}
                  <span
                    className="ml-2 opacity-100 translate-x-0
                   transition-all duration-300 ease-out
                   group-hover:opacity-0 group-hover:translate-x-3"
                  >
                    »
                  </span>

                </span>
              </button>
            </div>



            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-blue-100 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Secure payment</span>
              </div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>100% safe</span>
              </div>
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Instant access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* testimonial */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#08368B]">
              Our Customers Review
            </h2>
            <p className="mt-2 text-[#0A2540B2] text-[20px]">
              Here's what they have to say about us.
            </p>
          </div>

          {/* Slider */}
          <div className="overflow-hidden">
            <div className="group flex w-max animate-testimonial-scroll hover:[animation-play-state:paused]">

              {/* Duplicate testimonials for seamless loop */}
              {[...testimonials, ...testimonials].map((item, i) => (
                <div
                  key={i}
                  className="w-[90vw] sm:w-[50vw] lg:w-[33vw] px-4 flex-shrink-0"
                >
                  <div className="bg-white border rounded-2xl shadow-sm p-6 h-full flex flex-col justify-between hover:shadow-md transition">

                    {/* Quote */}
                    <p className="text-[#000000] text-[20px] text-justify italic leading-relaxed mb-6">
                      “{item.text}”
                    </p>

                    {/* Footer */}
                    <div className="flex items-center gap-4 mt-auto">
                      {/* <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-12 h-12 rounded-full object-cover"
                      /> */}
                      <div>
                        <p className="font-bold text-[19px] text-gray-900">
                          {item.name}
                        </p>
                        <p className="text-yellow-400 text-sm">
                          {"★★★★★".slice(0, item.rating)}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}

            </div>
          </div>


          {/* Navigation */}
          {/* <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-blue-300 text-blue-600 hover:bg-blue-50 transition flex items-center justify-center"
            >
              ←
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#06378D] to-[#008CFF] text-white hover:bg-blue-700 transition flex items-center justify-center"
            >
              →
            </button>
          </div> */}

        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#08368B]">
              Why Trust Us?
            </h2>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div className="bg-white border rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition">
              <div className="flex justify-center -mt-14 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#06378D] to-[#008CFF] flex items-center justify-center shadow-lg">
                  <Building2Icon className="text-white w-7 h-7" />
                </div>
              </div>
              <h3 className="text-[22px] font-bold text-[#0A2540] mb-3">
                10+ Years Experience
              </h3>
              <p className="text-[#0A2540B2] text-[16px] leading-relaxed">
                Our team has over a decade of experience in Dubai real estate
                market.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition">
              <div className="flex justify-center -mt-14 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#06378D] to-[#008CFF] flex items-center justify-center shadow-lg">
                  <Users2 className="text-white w-7 h-7" />
                </div>
              </div>
              <h3 className="text-[22px] font-bold text-[#0A2540] mb-3">
                5,000+ Clients Served
              </h3>
              <p className="text-[#0A2540B2] text-[16px] leading-relaxed">
                Helped thousands of Indians invest successfully in Dubai property.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition">
              <div className="flex justify-center -mt-14 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#06378D] to-[#008CFF] flex items-center justify-center shadow-lg">
                  <BadgeCheck className="text-white w-7 h-7" />
                </div>
              </div>
              <h3 className="text-[22px] font-bold text-[#0A2540] mb-3">
                Licensed Experts
              </h3>
              <p className="text-[#0A2540B2] text-[16px] leading-relaxed">
                All our advisors are RERA-certified Dubai property professionals.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div id="faqs" className="bg-[#0047FF0D] py-16 px-4 sm:px-6 md:px-8 text-black">
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <h1 className="text-[#08368B] text-center text-3xl sm:text-4xl lg:text-[50px] font-bold mb-4 leading-tight">
            Frequently Asked Questions
          </h1>

          <p className="text-center text-[#111111] text-[20px] mb-10 sm:mb-12">
            Everything you need to know about the consultation process
          </p>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg"
              >

                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-5 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="cursor-pointer text-base sm:text-lg text-gray-900">
                    {faq.question}
                  </span>

                  <span className="cursor-pointer text-[#0A3B36] flex-shrink-0">
                    {openIndex === index ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Plus className="w-6 h-6" />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="px-5 pb-5 pt-1">
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-16">
          <button
            onClick={() => setShowModal(true)}
            className="group relative overflow-hidden bg-[#FFB800] text-black
               px-8 py-4 rounded-md font-semibold shadow-lg
               transition hover:brightness-95
               shine-btn"
          >
            <span className="relative flex items-center">

              {/* LEFT ARROW (hidden by default, shows on hover) */}
              <span
                className="absolute left-0 opacity-0 -translate-x-3
                   transition-all duration-300 ease-out
                   group-hover:opacity-100 group-hover:translate-x-0"
              >
                »
              </span>

              {/* TEXT */}
              <span
                className="transition-all duration-300 ease-out
                   group-hover:translate-x-4"
              >
                Ask Me Your Questions
              </span>

              {/* RIGHT ARROW (visible by default, hides on hover) */}
              <span
                className="ml-2 opacity-100 translate-x-0
                   transition-all duration-300 ease-out
                   group-hover:opacity-0 group-hover:translate-x-3"
              >
                »
              </span>

            </span>
          </button>
        </div>

      </div>




      {/* footer */}
      <footer className="bg-[#FFFFFF] text-black">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">


          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* About the Book */}
            <div>
              {/* <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">About Consultant</h3> */}
              <img
                src={logo}
                alt="1XL Infra Logo"
                className="h-6 w-auto mb-4"
              />
              <p className="text-black text-[18px] leading-relaxed text-justify">
                Expert Guidance, Tailored Just for You
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">Quick Links</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.src}
                      className="text-black text-[18px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
                    >
                      {link.link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">Legal</h3>
              <ul className="space-y-3">
                {[
                  { name: "Privacy Policy", path: "/qa/privacy-policy" },
                  { name: "Terms & Conditions", path: "/qa/terms" },
                  { name: "Return Policy", path: "/qa/return-policy" },
                  { name: "Shipping Policy", path: "/qa/shipping-policy" },
                  { name: "Cookie Policy", path: "/qa/cookie-policy" },
                  { name: "Payment Policy", path: "/qa/payment-policy" },
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.path}
                      className="text-black hover:text-blue-500 text-[18px] transition-all inline-block px-2 py-1 rounded-md hover:bg-white/10"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>


            {/* Connect With Us */}
            <div>
              <h3 className="text-[20px] font-bold mb-4 text-[#08368B]">Connect With Us</h3>

              {/* Email */}
              <a
                href="mailto:support@1XL.com"
                className="flex items-center gap-2 text-black hover:text-blue-900 text-sm mb-6 group hover:bg-white/10"
                target="blank"
              >
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="none" npm
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="break-all text-[18px]">
                  support@1XL.com                </span>
              </a>

              <div className="flex flex-nowrap gap-2 pb-2">
                <a
                  href="https://www.instagram.com/mamatajain1xl/"
                  className="relative group w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Instagram"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Instagram
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/company/mamatajain1xl/"
                  className="relative group w-8 h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="LinkedIn"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    LinkedIn
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/MamataJain1XL/"
                  className="relative group w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Facebook"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Facebook
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@MamataJain1XL"
                  className="relative group w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="YouTube"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    YouTube
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="https://x.com/mamatajain1xl"
                  className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="X"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    X
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.threads.com/@mamatajain1xl"
                  className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Threads"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Threads
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="#fff"
                      d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                    />
                  </svg>
                </a>



                <a
                  href="https://www.pinterest.com/mamatajain1xl/"
                  className="relative group w-8 h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="Pinterest"
                  target="blank"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                    Pinterest
                  </span>
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-black my-8"></div>

          {/* Copyright */}


          <p className="text-center text-black text-sm">
            © {new Date().getFullYear()}
            <a href="https://drmamatajain.com/" target="blank" className="hover:text-blue-900 cursor-pointer"> Dr Mamata Dhiraj Jain. </a>
            All Rights Reserved.
          </p>

        </div>
      </footer>



      {/* ===================== MODAL ===================== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />

          {/* Modal Box */}
          <div className="relative bg-white w-full max-w-xl mx-4 rounded-2xl shadow-2xl animate-[fadeIn_0.3s_ease-out]">

            {/* Header */}
            <div className="bg-gradient-to-r from-[#0A2540] to-[#1A4D6F] rounded-t-2xl px-6 py-5 text-white relative">
              <h2 className="text-xl font-semibold">Ask Your Three Questions</h2>
              <p className="text-sm opacity-90">
                Get expert answers within 24 hours for just ₹999
              </p>

              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 bg-white text-gray-700 rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form className="p-6 space-y-5" onSubmit={handleSubmit}>

              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Your Name *"
                  className="modal-input"
                />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email Address *"
                  className="modal-input"
                />
              </div>



              {/* Phone */}
              {/* Phone */}
              <div className="flex gap-2 items-center">

                {/* Country Code */}
                <div className="relative w-[90px] h-[44px] border bg-gray-100  border-gray-300 rounded-xl px-3 pr-8 flex items-center">

                  {/* Value */}
                  <span className="text-sm font-medium ">
                    {selectedCountryCode || "+91"}
                  </span>

                  {/* Arrow */}
                  <svg
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>

                  {/* Invisible Select */}
                  <select
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    value={selectedCountryCode}
                    onChange={(e) => setSelectedCountryCode(e.target.value)}
                  >
                    {countryCodes.map((code) => (
                      <option key={code.id} value={`+${code.phonecode}`}>
                        {code.nicename} (+{code.phonecode})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Phone Number */}
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="Contact Number *"
                  minLength={7}
                  maxLength={15}
                  className="flex-1 h-[44px] border bg-gray-100 border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-[#0A2540]"
                />
              </div>

              {/* Company */}
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                type="text"
                placeholder="Company / Organization"
                className="modal-input"
              />


              {/* Questions */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Your Questions:
                </p>

                <textarea
                  name="q1"
                  value={formData.q1}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Question 1 *"
                  className="modal-input resize-none"
                />

                <textarea
                  name="q2"
                  value={formData.q2}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Question 2 *"
                  className="modal-input resize-none"
                />

                <textarea
                  name="q3"
                  value={formData.q3}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Question 3 *"
                  className="modal-input resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FFC400] text-[#08368B] py-3 rounded-md font-semibold shadow-md hover:brightness-95 transition disabled:opacity-60"
              >
                {loading ? "Redirecting to Payment..." : "Submit And Pay »"}
              </button>

              <p className="text-xs text-center text-gray-500">
                🔒 Secure Stripe payment • Answers in 24 hours
              </p>
            </form>
          </div>
        </div>
      )}

      {/* ===================== MODAL END ===================== */}

      {
        loading && (
          <div className="fixed inset-0 bg-black/50 flex flex-col items-center justify-center z-50">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-white text-lg font-medium">Processing your payment...</p>
          </div>
        )
      }
    </div >
  )
}

export default Consultation
