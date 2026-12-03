// ============================================================
//  ⭐ EDIT YOUR INFO HERE — Everything on the site updates
//  from this single file. Just change the text below.
// ============================================================

export const portfolioData = {
  // --- Your Name & Intro ---
  name: "Md Shahin Ali",
  title: "UGC Ad Creator",
  tagline: "I create authentic, scroll-stopping UGC videos that turn viewers into buyers!",
  description:
    "I'm a UGC (User Generated Content) Creator helping brands grow with real, relatable content. I create product reviews, unboxings, testimonials, and ad videos that perform on TikTok, Instagram Reels, and Facebook.",
  location: "Bangladesh",
  profileImage: "/images/profile.jpg", // Put your photo as public/images/profile.jpg

  // --- Contact Info ---
  whatsapp: "8801886298044", // Country code + number, no + sign
  whatsappDisplay: "+880 1886-298044",
  email: "mdshahinali21100@gmail.com",
  instagram: "https://instagram.com/yourusername",
  tiktok: "https://tiktok.com/@yourusername",
  youtube: "https://youtube.com/@yourusername",

  // --- Stats ---
  stats: [
    { number: "50+", label: "Projects Done" },
    { number: "30+", label: "Happy Clients" },
    { number: "1M+", label: "Views Generated" },
  ],

  // --- Services ---
  services: [
    {
      icon: "🎬",
      title: "Product Review Video",
      desc: "Honest, real-life product reviews that highlight the best features and build trust.",
    },
    {
      icon: "📦",
      title: "Unboxing Video",
      desc: "Exciting unboxing videos that wow customers from the very first impression.",
    },
    {
      icon: "💬",
      title: "Testimonial Video",
      desc: "Trustworthy testimonials that build confidence in your brand.",
    },
    {
      icon: "📱",
      title: "TikTok / Reels Ad",
      desc: "Trending short-form video ads designed to go viral and drive sales.",
    },
  ],

  // --- Your Work ---
  // type: "video" for video files, "image" for photos
  // Put your files in public/works/ folder, then write the name here
  works: [
    {
      id: 1,
      title: "Skincare Product Ad",
      category: "Beauty",
      type: "video",
      src: "/works/work1.mp4", // Your video filename here
      poster: "/images/work1.svg",
      description: "30-second product demo ad",
    },
    {
      id: 2,
      title: "Fashion Unboxing",
      category: "Fashion",
      type: "video",
      src: "/works/work2.mp4",
      poster: "/images/work2.svg",
      description: "Unboxing + first impression",
    },
    {
      id: 3,
      title: "Food Review Reel",
      category: "Food",
      type: "image",
      src: "/images/work3.svg",
      description: "Viral food review content",
    },
    {
      id: 4,
      title: "Tech Gadget Review",
      category: "Tech",
      type: "video",
      src: "/works/work4.mp4",
      poster: "/images/work4.svg",
      description: "Product testing video",
    },
    {
      id: 5,
      title: "Fitness Product Ad",
      category: "Fitness",
      type: "image",
      src: "/images/work5.svg",
      description: "Before / after story ad",
    },
    {
      id: 6,
      title: "App Promo Video",
      category: "App",
      type: "video",
      src: "/works/work6.mp4",
      poster: "/images/work6.svg",
      description: "Mobile app promotional video",
    },
  ],

  // --- Testimonials ---
  testimonials: [
    {
      name: "Rahim Ahmed",
      role: "Brand Owner, Fashion BD",
      text: "Amazing work! Our sales doubled after the video was published. Very professional and delivered on time.",
    },
    {
      name: "Sadia Rahman",
      role: "Marketing Manager",
      text: "The UGC videos look so real and engaging that our ad campaign got outstanding results.",
    },
    {
      name: "Tanvir Hasan",
      role: "E-commerce Seller",
      text: "The video made for my product got 50K views on TikTok! Highly recommended.",
    },
  ],
};
