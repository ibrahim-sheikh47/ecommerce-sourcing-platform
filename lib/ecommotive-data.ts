import {
  ArrowRight,
  Award,
  BarChart2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Dumbbell,
  Gift,
  Globe,
  Headphones,
  Heart,
  Home,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Smartphone,
  Star,
  Target,
  TrendingUp,
  Truck,
  Users,
  X,
  Zap,
  Shield,
  Gem,
  Activity,
  Box,
  Tag,
} from "lucide-react";
export const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    icon: Shield,
    title: "Amazon Account Reinstatement",
    desc: "End-to-end handling of Section 2 and Section 3 suspensions, POA drafting, appeal submission, and escalation until your account is back online.",
  },
  {
    icon: ShoppingBag,
    title: "Amazon & eBay Store Management",
    desc: "Full management for UK, US, and Australian eBay stores, including MC999 suspension appeals, policy resolution, and account health monitoring.",
  },
  {
    icon: Target,
    title: "Plan of Action Drafting",
    desc: "Custom-written, policy-compliant POAs tailored to your actual violation, business model, and supporting documentation.",
  },
  {
    icon: Globe,
    title: "US LLC & UK LTD Formation",
    desc: "Formation support for non-resident sellers, including registered agent guidance, EIN/DUNS acquisition, and marketplace setup.",
  },
  {
    icon: DollarSign,
    title: "Virtual Banking Setup",
    desc: "Guidance for USD/GBP business banking solutions including Airwallex, Payoneer, WorldFirst, and payout troubleshooting.",
  },
  {
    icon: Headphones,
    title: "Ongoing Account Health",
    desc: "Proactive monitoring, policy compliance checks, and violation prevention so you can keep selling with confidence.",
  },
  {
    icon: Award,
    title: "Business Establishment Support",
    desc: "Build your business from solid ground with guidance for local entrepreneurs and international sellers establishing a new presence.",
  },
];

export const FEATURES = [
  {
    icon: Award,
    title: "5+ Years of Marketplace Experience",
    desc: "Deep, current knowledge of Amazon and eBay policy enforcement across the US, UK, and Australian markets.",
    tag: "Experience",
  },
  {
    icon: Target,
    title: "Custom POAs, Not Templates",
    desc: "Every appeal is written around your specific case, evidence, violation, and actual business model.",
    tag: "Precision",
  },
  {
    icon: ShoppingBag,
    title: "We Operate Our Own Stores",
    desc: "Our strategies are tested on real marketplace accounts, not just theory or recycled advice.",
    tag: "Firsthand",
  },
  {
    icon: Headphones,
    title: "Transparent End-to-End Support",
    desc: "From company formation and banking to reinstatement and account health, you always know what is happening next.",
    tag: "Support",
  },
];

export const CATEGORIES = [
  { icon: Monitor, label: "Electronics & Gadgets" },
  { icon: Tag, label: "Fashion & Apparel" },
  { icon: Home, label: "Home & Garden" },
  { icon: Heart, label: "Beauty & Care" },
  { icon: Dumbbell, label: "Sports & Fitness" },
  { icon: Gift, label: "Kids & Toys" },
  { icon: Leaf, label: "Health & Wellness" },
  { icon: Smartphone, label: "Smart Devices" },
  { icon: ShoppingBag, label: "Bags & Accessories" },
  { icon: Box, label: "Packaging & Print" },
  { icon: Activity, label: "Medical & Safety" },
  { icon: Globe, label: "Custom Categories" },
];

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Amazon FBA Seller, USA",
    rating: 5,
    text: "Ecommotive completely transformed our operation. Revenue jumped from $30k to $120k monthly in just 6 months. Their supplier network is genuinely unmatched. If you are serious about scaling, this is the team you need.",
    img: "photo-1494790108755-2616b612b786",
  },
  {
    name: "James Khoury",
    role: "E-commerce Entrepreneur, UK",
    rating: 5,
    text: "I have worked with 4 sourcing agents before Ecommotive. None come close. They found us a hero product with 62% gross margin that became our number-one best seller. The ROI speaks for itself.",
    img: "photo-1507003211169-0a1dd7228f2d",
  },
  {
    name: "Priya Sharma",
    role: "Shopify Store Owner, Canada",
    rating: 5,
    text: "Their market intelligence is extraordinary. They spotted a trending niche 3 months before everyone else. Our first-mover advantage paid for the entire annual plan in the first week alone.",
    img: "photo-1438761681033-6461ffad8d80",
  },
  {
    name: "Marcus Thompson",
    role: "Private Label Brand, Australia",
    rating: 5,
    text: "From zero to 7-figure brand in 18 months. Ecommotive handled sourcing, packaging, brand identity, and Amazon PPC. They are true partners, not just vendors. I cannot recommend them enough.",
    img: "photo-1472099645785-5658abf4ff4e",
  },
];

export const PLANS = [
  {
    name: "Starter",
    monthly: 110,
    annual: 110,
    desc: "Simple Section 2 appeals with a single violation.",
    features: [
      "2-day turnaround",
      "Custom POA drafting",
      "Appeal submission guidance",
      "Single violation review",
    ],
    cta: "Choose Starter",
    highlight: false,
  },
  {
    name: "Standard",
    monthly: 230,
    annual: 230,
    desc: "Multi-violation cases and standard POA drafting.",
    features: [
      "4-day turnaround",
      "Multi-violation review",
      "Custom policy-compliant POA",
      "Appeal management support",
      "Documentation checklist",
    ],
    cta: "Choose Standard",
    highlight: true,
  },
  {
    name: "Advanced",
    monthly: 350,
    annual: 350,
    desc: "Complex cases, executive escalation, and multiple violations.",
    features: [
      "7-day turnaround",
      "Complex case strategy",
      "Executive escalation support",
      "Multiple ASINs and violations",
      "Priority communication",
    ],
    cta: "Choose Advanced",
    highlight: false,
  },
];

export const FAQS = [
  {
    q: "How long does an Amazon reinstatement typically take?",
    a: "It depends on the violation and Amazon's response time. Straightforward cases can resolve in days, while complex cases and executive escalations can take several weeks. We give you a realistic timeline after reviewing your case.",
  },
  {
    q: "Can you guarantee my account will be reinstated?",
    a: "No one can honestly guarantee reinstatement because Amazon makes the final decision. We guarantee a researched, policy-compliant POA and full effort through every available appeal channel.",
  },
  {
    q: "Do I need a Letter of Authorization?",
    a: "It depends on your violation type and sourcing method. We review your situation and tell you exactly what documentation is required without asking you to submit anything false or misleading.",
  },
  {
    q: "Can you help non-residents form an LLC or set up banking?",
    a: "Yes. We specialize in supporting non-resident business owners with US LLC and UK LTD formation, virtual banking, EIN/DUNS guidance, and marketplace registration.",
  },
  {
    q: "What marketplaces do you work with?",
    a: "Amazon and eBay across the US, UK, and Australian marketplaces.",
  },
  {
    q: "How do we get started?",
    a: "Book a one-hour consultation for $10 so we can review your case and give you a clear plan before any paid service begins.",
  },
];

export const STATS = [
  {
    value: 5,
    suffix: "+",
    prefix: "",
    label: "Years of experience",
    icon: Award,
  },
  {
    value: 2,
    suffix: "",
    prefix: "",
    label: "Marketplaces supported",
    icon: ShoppingBag,
  },
  {
    value: 3,
    suffix: "",
    prefix: "",
    label: "Markets: US, UK, AU",
    icon: Globe,
  },
  {
    value: 24,
    suffix: "h",
    prefix: "",
    label: "Typical inquiry response",
    icon: Headphones,
  },
];
