import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Navigation,
  Play,
  ExternalLink,
  Check,
  Sprout,
  Flower2,
  Shovel,
  Trees,
  Sparkles,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';

const WHATSAPP_NUMBER = '916375676785';
const WHATSAPP_DISPLAY = '+91-6375676785';
const CALL_PRIMARY_DISPLAY = '+91 83870 10001';
const CALL_PRIMARY_TEL = 'tel:+918387010001';
const CALL_SECONDARY_TEL = 'tel:+916375676785';

const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=The+Plants+Market+Near+Park+Avenue+Colony+Padampur+Road+Sri+Ganganagar+Rajasthan+335001';
const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=The+Plants+Market,+Near+Park+Avenue+Colony,+Padampur+Road,+Sri+Ganganagar,+Rajasthan+335001&t=&z=14&ie=UTF8&iwloc=&output=embed';

const INSTAGRAM_URL = 'https://www.instagram.com/theplantsmarket_sgnr/';
const FACEBOOK_URL = 'https://www.facebook.com/ThePlantsMarket';
const YOUTUBE_URL = 'https://www.youtube.com/@ThePlantsMarket';

function buildWhatsAppUrl(message) {
  const text =
    message ||
    'Namaste The Plants Market! I visited your website and would like to enquire about plants and gardening supplies.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.49 1.337 5.01L2 22l5.127-1.343a9.97 9.97 0 0 0 4.901 1.287h.004c5.522 0 10.007-4.485 10.007-10.007C22.039 6.485 17.554 2 12.031 2Zm5.822 14.139c-.246.695-1.432 1.328-1.996 1.413-.511.077-1.158.11-1.87-.117-.432-.137-.986-.32-1.696-.626-2.984-1.288-4.933-4.293-5.082-4.492-.149-.199-1.213-1.614-1.213-3.079 0-1.465.768-2.185 1.04-2.483.273-.298.595-.373.793-.373.198 0 .397.002.57.01.183.009.428-.069.67.512.248.596.843 2.06.917 2.209.075.149.124.323.025.521-.099.199-.149.323-.298.497-.148.174-.313.388-.446.521-.149.149-.304.31-.13.608.173.298.771 1.272 1.655 2.06 1.137 1.014 2.096 1.328 2.393 1.477.298.149.471.124.645-.074.173-.199.744-.869.942-1.167.199-.298.397-.248.67-.149.272.099 1.735.819 2.033.968.297.149.496.223.57.347.075.125.075.72-.172 1.416Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12.061C22 6.505 17.523 2 12 2S2 6.505 2 12.061c0 5.022 3.657 9.184 8.438 9.939v-7.03h-2.54v-2.909h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.888h2.773l-.443 2.909h-2.33V22c4.78-.755 8.437-4.917 8.437-9.939Z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

const DEPARTMENTS = [
  {
    id: 'plants-flowers',
    shortLabel: 'Plants & Flowers',
    title: 'Plants & Seasonal Flowers',
    hindi: 'फलदार, छायादार व सजावटी पौधे',
    description:
      'Healthy indoor air-purifying plants, tall Areca and Foxtail palms, bougainvillea and flowering creepers, sacred Tulsi varieties, and regional fruit & shade saplings acclimatized for Rajasthan weather.',
    highlights: ['Indoor & Tropical Palms', 'Flowering Creepers & Roses', 'Fruit & Shade Trees'],
    image: '/images/dept-plants.jpg',
    icon: Flower2,
    waText:
      'Namaste The Plants Market! I would like to check availability and prices for Indoor/Outdoor Plants & Palms.',
  },
  {
    id: 'pots-planters',
    shortLabel: 'Pots, Planters & Stands',
    title: 'Pots, Planters & Metal Stands',
    hindi: 'सिरेमिक, मिट्टी, सीमेंट व सी-क्राफ्ट गमले और स्टैंड्स',
    description:
      'Glazed Indian and imported ceramic pots, handmade woven sea-craft planters, breathable clay (mitti), durable cement and plastic gamlas, paired with heavy-duty powder-coated iron stands.',
    highlights: ['Imported & Glazed Ceramic', 'Handmade Sea-Craft & Clay', 'Tiered Metal Plant Stands'],
    image: '/images/dept-planters.jpg',
    icon: Sprout,
    waText:
      'Namaste The Plants Market! Please share designs and rates for Ceramic Pots, Gamlas, and Metal Plant Stands.',
  },
  {
    id: 'fertilizers-compost',
    shortLabel: 'Fertilizers & Compost',
    title: 'Fertilizers & Organic Compost',
    hindi: 'वर्मीकम्पोस्ट, नीम खली व जैविक खाद',
    description:
      'Fixed-price wholesale and retail organic vermicompost, neem khali, bone meal, cocopeat, aged manure, and balanced NPK & DAP nutrients for fast root growth and heavy blooming.',
    highlights: ['Organic Vermicompost', 'Neem Khali & Bone Meal', 'Retail & Bulk Fixed Rates'],
    image: '/images/dept-compost.jpg',
    icon: Sparkles,
    waText:
      'Namaste The Plants Market! I want to enquire about Organic Vermicompost, Neem Khali, and Fertilizers.',
  },
  {
    id: 'gardening-tools',
    shortLabel: 'Gardening Tools',
    title: 'Gardening Tools & Accessories',
    hindi: 'गार्डनिंग टूल्स व एसेसरीज',
    description:
      'Sharp pruning shears, ergonomic hand trowels and forks, watering cans, pressure sprayers, decorative river pebbles, moss sticks, and everyday terrace-garden fittings.',
    highlights: ['Pruners, Trowels & Forks', 'Sprayers & Watering Cans', 'Pebbles & Moss Sticks'],
    image: '/images/dept-tools.jpg',
    icon: Shovel,
    waText:
      'Namaste The Plants Market! I am looking for Gardening Tools and terrace garden accessories.',
  },
  {
    id: 'green-solutions',
    shortLabel: 'Green Solutions & Home Styling',
    title: 'Green Solutions & New Home Styling',
    hindi: 'नए घर, बालकनी व बगीचे की सजावट',
    description:
      'Built a new home in Sri Ganganagar? Bring photos of your porch, balcony, driveway, or lawn and we will match the right long-living plants with statement ceramic planters and soil mixes.',
    highlights: ['New Home Entrance & Porch', 'Balcony & Terrace Makeovers', 'Bulk Farmhouse Plantation'],
    image: '/images/dept-styling.jpg',
    icon: Trees,
    waText:
      'Namaste The Plants Market! We want plant and ceramic planter suggestions for styling our home/garden in Sri Ganganagar.',
  },
];

const NURSERY_VIDEOS = [
  {
    id: '5ux7Q4J84W0',
    title: 'New Home Plant & Ceramic Planter Tour',
    subtitle: 'Indoor plants, imported ceramic, sea-craft & clay pots in stock',
    poster: '/images/video-tour-9x16.jpg',
    url: 'https://www.youtube.com/shorts/5ux7Q4J84W0',
  },
  {
    id: '-_tZ21Nay3c',
    title: 'Best Quality Palm Varieties',
    subtitle: 'Lush Areca, Foxtail & courtyard palms on Padampur Road',
    poster: '/images/video-palms-9x16.jpg',
    url: 'https://www.youtube.com/shorts/-_tZ21Nay3c',
  },
  {
    id: 'NINsltRQMr0',
    title: 'Designer Planter Stands & Gamlas',
    subtitle: 'Sturdy metal stands, terracotta & cement pots at nursery rates',
    poster: '/images/video-stands-9x16.jpg',
    url: 'https://www.youtube.com/shorts/NINsltRQMr0',
  },
  {
    id: 'vX8T9Shzu3c',
    title: '5 Best Composts & Organic Khad',
    subtitle: 'Vermicompost, neem khali & bone meal at fixed wholesale prices',
    poster: '/images/video-compost-9x16.jpg',
    url: 'https://www.youtube.com/shorts/vX8T9Shzu3c',
  },
];

const ENQUIRY_TOPICS = [
  'Indoor & Outdoor Plants',
  'Ceramic Pots & Metal Stands',
  'Organic Compost / Bulk Khad',
  'Gardening Tools & Accessories',
  'New Home Garden Setup',
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState(['Indoor & Outdoor Plants']);
  const [customerNote, setCustomerNote] = useState('');

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleWhatsAppEnquirySubmit = (e) => {
    e.preventDefault();
    const topicsLine =
      selectedTopics.length > 0
        ? `Interested in: ${selectedTopics.join(', ')}`
        : 'Interested in nursery plants & supplies';
    const noteLine = customerNote.trim() ? `\nDetails: ${customerNote.trim()}` : '';
    const msg = `Namaste The Plants Market (Sri Ganganagar)!\n${topicsLine}${noteLine}\nPlease share availability and details.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EE] text-[#132316]">
      {/* Top Location & Phone Bar */}
      <div className="bg-[#0D3B18] text-[#EEF4EE] text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#A4E44E] shrink-0" />
            <span>Near Park Avenue Colony, Padampur Road, Sri Ganganagar (RJ)</span>
          </div>
          <div className="hidden md:flex items-center gap-5 tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#C7DCC9]">
              <Clock className="w-3.5 h-3.5 text-[#A4E44E]" />
              Open Daily: 8:00 AM – 8:00 PM
            </span>
            <a
              href={CALL_PRIMARY_TEL}
              className="inline-flex items-center gap-1.5 hover:text-[#A4E44E] transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#A4E44E]" />
              {CALL_PRIMARY_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header with New Wide Horizontal Logo */}
      <header className="sticky top-0 z-40 bg-[#F7F5EE]/95 backdrop-blur-md border-b border-[#0D3B18]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center shrink-0 group"
            aria-label="The Plants Market — Home"
          >
            <img
              src="/images/logo-wide.png"
              alt="The Plants Market — Nursery & Gardening Store, Green India Green Future"
              className="h-14 sm:h-18 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-[#1B3320]">
            <a href="#collections" className="hover:text-[#0B5E1E] transition-colors">
              What We Stock
            </a>
            <a href="#videos" className="hover:text-[#0B5E1E] transition-colors">
              Nursery Videos
            </a>
            <a href="#social" className="hover:text-[#0B5E1E] transition-colors">
              Instagram &amp; Facebook
            </a>
            <a href="#visit" className="hover:text-[#0B5E1E] transition-colors">
              Visit &amp; Map
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href={CALL_PRIMARY_TEL}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#0D3B18]/20 text-[#132316] font-semibold text-sm hover:bg-[#ECE8DA] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0B5E1E]" />
              <span className="hidden xl:inline">83870 10001</span>
              <span className="xl:hidden">Call Store</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-[#117A2F] hover:bg-[#0D6225] active:scale-[0.98] text-white font-bold text-sm shadow-sm transition-all tabular-nums"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#0D3B18]/20 text-[#132316] hover:bg-[#ECE8DA]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-[#0D3B18]/10 bg-[#F7F5EE] px-4 pt-3 pb-5 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
              <a
                href="#collections"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-[#ECE8DA]/70 text-[#132316]"
              >
                What We Stock
              </a>
              <a
                href="#videos"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-[#ECE8DA]/70 text-[#132316]"
              >
                Nursery Videos
              </a>
              <a
                href="#social"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-[#ECE8DA]/70 text-[#132316]"
              >
                Social Media
              </a>
              <a
                href="#visit"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-[#ECE8DA]/70 text-[#132316]"
              >
                Google Maps
              </a>
            </div>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#117A2F] text-white font-bold text-sm tabular-nums"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Chat on WhatsApp ({WHATSAPP_DISPLAY})
              </a>
              <a
                href={CALL_PRIMARY_TEL}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#0D3B18]/20 text-[#132316] font-semibold text-sm tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0B5E1E]" />
                Call Store: {CALL_PRIMARY_DISPLAY}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 min-w-0 space-y-6 animate-hero-enter">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0F2614] text-balance">
                  Healthy plants, ceramic planters, and pure compost in Sri Ganganagar.
                </h1>

                <p className="text-base sm:text-lg text-[#354939] leading-relaxed max-w-[62ch]">
                  Walk through thousands of indoor and outdoor plants, Areca &amp; Foxtail palms,
                  imported ceramic and handmade sea-craft gamlas, metal stands, and wholesale
                  organic vermicompost at fixed nursery rates on Padampur Road.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#117A2F] hover:bg-[#0C6124] active:scale-[0.98] text-white font-bold text-base soft-elevation transition-all tabular-nums"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                  </a>

                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-[#ECE8DA] hover:bg-[#E2DEC9] text-[#132316] font-semibold text-base transition-colors"
                  >
                    <Navigation className="w-4 h-4 text-[#0B5E1E]" />
                    <span>Get Directions</span>
                  </a>
                </div>

                {/* Grounded Local Store Facts */}
                <div className="pt-4 border-t border-[#0D3B18]/12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="font-bold text-[#0F2614]">Padampur Road</p>
                    <p className="text-[#3A4E3E]">Near Park Avenue Colony, SGNR</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0F2614] tabular-nums">8:00 AM – 8:00 PM</p>
                    <p className="text-[#3A4E3E]">Open all 7 days a week</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0F2614] tabular-nums">23,500+ Gardeners</p>
                    <p className="text-[#3A4E3E]">Following on Instagram &amp; Facebook</p>
                  </div>
                </div>
              </div>

              {/* Right Hero Photograph */}
              <div className="lg:col-span-6 min-w-0 animate-hero-enter-delay">
                <div className="relative rounded-3xl overflow-hidden bg-[#E5E0CE] soft-elevation border border-[#0D3B18]/10">
                  <img
                    src="/images/nursery-hero.jpg"
                    alt="Sunlit nursery walkway lined with Areca palms, bougainvillea, glazed ceramic pots, woven baskets, terracotta gamlas, and metal plant stands"
                    className="w-full aspect-16/10 sm:aspect-16/11 object-cover"
                  />
                  <div className="bg-[#0D3B18] text-[#F5F7F2] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="font-medium">
                      आपके घर और बगीचे की हर जरूरत, एक ही जगह!
                    </span>
                    <a
                      href="#videos"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#A4E44E] hover:underline"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Watch Nursery Reels
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Emblem Categories Quick Jump Strip */}
            <div className="mt-10 sm:mt-14 pt-6 border-t border-[#0D3B18]/10 flex flex-wrap items-center justify-start lg:justify-between gap-2.5">
              {DEPARTMENTS.map((dept) => {
                const IconComponent = dept.icon;
                return (
                  <a
                    key={dept.id}
                    href={`#${dept.id}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/85 hover:bg-white border border-[#0D3B18]/12 text-sm font-semibold text-[#152B19] transition-all hover:-translate-y-0.5"
                  >
                    <IconComponent className="w-4 h-4 text-[#117A2F] shrink-0" />
                    <span>{dept.shortLabel}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Collections / 5 Signature Departments Section */}
        <section id="collections" className="py-16 sm:py-20 bg-[#ECE8DA]/65 border-y border-[#0D3B18]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 sm:mb-14">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#0F2614] text-balance">
                Everything your home garden, terrace, or lawn needs under one roof.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#3A4E3E] leading-relaxed">
                From hardy Rajasthan-ready palms and fruit saplings to imported ceramic planters
                and wholesale organic khad, message us on WhatsApp for today&apos;s live stock photos
                and fixed prices.
              </p>
            </div>

            {/* Asymmetric Primary Pair (7 / 5 split) */}
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 mb-8">
              {DEPARTMENTS.slice(0, 2).map((dept, index) => (
                <article
                  key={dept.id}
                  id={dept.id}
                  className={`${
                    index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                  } group rounded-3xl overflow-hidden bg-[#F7F5EE] border border-[#0D3B18]/12 card-elevation flex flex-col`}
                >
                  <div className="overflow-hidden aspect-16/10 bg-[#DFDAC8]">
                    <img
                      src={dept.image}
                      alt={dept.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-2xl font-semibold text-[#0F2614]">{dept.title}</h3>
                        <span className="text-sm font-medium text-[#117A2F]">{dept.hindi}</span>
                      </div>
                      <p className="mt-2.5 text-[#3A4E3E] text-[15px] leading-relaxed">
                        {dept.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {dept.highlights.map((item) => (
                          <li
                            key={item}
                            className="px-3 py-1 rounded-full bg-[#ECE8DA] text-[#17301C] text-xs font-semibold"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={buildWhatsAppUrl(dept.waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0B5E1E] hover:text-[#084415] group/link"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#117A2F]" />
                      <span>Ask stock &amp; prices on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Remaining 3 Departments Editorial Ledger Rows */}
            <div className="divide-y divide-[#0D3B18]/12 rounded-3xl bg-[#F7F5EE] border border-[#0D3B18]/12 card-elevation overflow-hidden">
              {DEPARTMENTS.slice(2).map((dept) => (
                <article
                  key={dept.id}
                  id={dept.id}
                  className="grid md:grid-cols-12 gap-6 p-5 sm:p-7 items-center group"
                >
                  <div className="md:col-span-4 rounded-2xl overflow-hidden aspect-16/10 bg-[#DFDAC8]">
                    <img
                      src={dept.image}
                      alt={dept.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="md:col-span-5 space-y-2">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#0F2614]">
                      {dept.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#117A2F]">{dept.hindi}</p>
                    <p className="text-[15px] text-[#3A4E3E] leading-relaxed">{dept.description}</p>
                  </div>
                  <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-3">
                    <div className="flex flex-wrap md:justify-end gap-1.5">
                      {dept.highlights.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-full bg-[#ECE8DA] text-[#17301C] text-xs font-semibold"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <a
                      href={buildWhatsAppUrl(dept.waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D3B18] hover:bg-[#117A2F] text-white text-sm font-semibold transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Enquire Now</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Real Nursery Videos & Social Media Community */}
        <section id="videos" className="py-16 sm:py-22 bg-[#0D3617] text-[#F5F7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F7F5EE] text-balance">
                  Step inside our Sri Ganganagar nursery.
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#C5DAC8] leading-relaxed">
                  Watch real walkthroughs of fresh plant arrivals, ceramic &amp; terracotta pot
                  displays, metal stands, and organic compost guides straight from our floor.
                </p>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F7F5EE] text-[#0D3617] font-bold text-sm hover:bg-[#E4EFE5] transition-colors self-start md:self-auto"
              >
                <InstagramIcon className="w-4 h-4 text-[#C13584]" />
                <span>Follow @theplantsmarket_sgnr</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 4 Vertical 9:16 Real Nursery Video Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {NURSERY_VIDEOS.map((video) => {
                const isPlaying = activeVideoId === video.id;
                return (
                  <div
                    key={video.id}
                    className="rounded-2xl overflow-hidden bg-[#134620] border border-[#CBE0CD]/15 flex flex-col"
                  >
                    <div className="relative aspect-9/16 bg-[#092610] overflow-hidden">
                      {isPlaying ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveVideoId(video.id)}
                          className="group relative w-full h-full text-left cursor-pointer"
                          aria-label={`Play video: ${video.title}`}
                        >
                          <img
                            src={video.poster}
                            alt={video.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#07200D]/90 via-[#07200D]/20 to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="w-14 h-14 rounded-full bg-[#F7F5EE]/95 text-[#0D3617] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </span>
                          </div>
                          <div className="absolute bottom-3 left-3.5 right-3.5">
                            <p className="text-base font-semibold text-white leading-snug">
                              {video.title}
                            </p>
                            <p className="mt-1 text-xs text-[#D0E3D2] line-clamp-2">
                              {video.subtitle}
                            </p>
                          </div>
                        </button>
                      )}
                    </div>

                    <div className="px-4 py-3 bg-[#103D1B] flex items-center justify-between gap-2 text-xs text-[#C7DCC9]">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideoId(isPlaying ? null : video.id)
                        }
                        className="font-semibold text-[#A4E44E] hover:underline cursor-pointer"
                      >
                        {isPlaying ? 'Close Player' : 'Play Here'}
                      </button>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white transition-colors"
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Media Channels Hub */}
            <div
              id="social"
              className="mt-12 sm:mt-14 pt-10 border-t border-[#CBE0CD]/15"
            >
              <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 sm:p-6 rounded-2xl bg-[#13451F] hover:bg-[#175225] border border-[#CBE0CD]/15 transition-all flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0">
                      <InstagramIcon className="w-6 h-6" />
                    </span>
                    <div>
                      <p className="font-bold text-lg text-white">Instagram</p>
                      <p className="text-sm text-[#A4E44E] font-medium">@theplantsmarket_sgnr</p>
                      <p className="mt-1 text-xs text-[#C7DCC9] tabular-nums">
                        16K+ Followers · 341+ Reels &amp; New Stock Posts
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#C7DCC9] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 sm:p-6 rounded-2xl bg-[#13451F] hover:bg-[#175225] border border-[#CBE0CD]/15 transition-all flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shrink-0">
                      <FacebookIcon className="w-6 h-6" />
                    </span>
                    <div>
                      <p className="font-bold text-lg text-white">Facebook</p>
                      <p className="text-sm text-[#A4E44E] font-medium">
                        The plants Market | Sri Ganganagar
                      </p>
                      <p className="mt-1 text-xs text-[#C7DCC9] tabular-nums">
                        7,500+ Followers · Seasonal Arrivals &amp; Offers
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#C7DCC9] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>

                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 sm:p-6 rounded-2xl bg-[#13451F] hover:bg-[#175225] border border-[#CBE0CD]/15 transition-all flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-xl bg-[#FF0000] text-white flex items-center justify-center shrink-0">
                      <YouTubeIcon className="w-6 h-6" />
                    </span>
                    <div>
                      <p className="font-bold text-lg text-white">YouTube</p>
                      <p className="text-sm text-[#A4E44E] font-medium">@ThePlantsMarket</p>
                      <p className="mt-1 text-xs text-[#C7DCC9]">
                        Nursery Tours, Plant Care &amp; Fertilizer Guides
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#C7DCC9] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Visit the Nursery (Google Maps + Direct WhatsApp Enquiry Form) */}
        <section id="visit" className="py-16 sm:py-22 bg-[#F7F5EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Google Maps + Store Address Card */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#0F2614] text-balance">
                    Visit our nursery on Padampur Road, Sri Ganganagar.
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[#3A4E3E]">
                    Located right near Park Avenue Colony on Padampur Road with easy car loading
                    for large pots, trees, and bulk compost sacks.
                  </p>
                </div>

                <div className="rounded-3xl overflow-hidden border border-[#0D3B18]/15 card-elevation bg-[#ECE8DA]">
                  <div className="aspect-16/10 w-full bg-[#DFDAC8]">
                    <iframe
                      title="Google Map Location — The Plants Market, Padampur Road, Sri Ganganagar"
                      src={MAPS_EMBED_URL}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                    />
                  </div>
                  <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-bold text-[#0F2614] text-base">
                        The Plants Market — Nursery &amp; Gardening Store
                      </p>
                      <p className="text-sm text-[#3A4E3E]">
                        Near Park Avenue Colony, Padampur Road, Sri Ganganagar, Rajasthan – 335001
                      </p>
                      <p className="text-xs font-semibold text-[#117A2F] tabular-nums">
                        Open Monday – Sunday · 8:00 AM to 8:00 PM
                      </p>
                    </div>
                    <a
                      href={MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0D3B18] hover:bg-[#117A2F] text-white font-semibold text-sm transition-colors shrink-0"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 tabular-nums">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[#ECE8DA]/80 hover:bg-[#E3DEC9] border border-[#0D3B18]/10 flex items-center gap-3.5 transition-colors"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#117A2F] text-white flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#3A4E3E]">WhatsApp Orders &amp; Photos</p>
                      <p className="text-base font-bold text-[#0F2614]">{WHATSAPP_DISPLAY}</p>
                    </div>
                  </a>

                  <a
                    href={CALL_PRIMARY_TEL}
                    className="p-4 rounded-2xl bg-[#ECE8DA]/80 hover:bg-[#E3DEC9] border border-[#0D3B18]/10 flex items-center gap-3.5 transition-colors"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#0D3B18] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#3A4E3E]">Nursery Call Desk</p>
                      <p className="text-base font-bold text-[#0F2614]">{CALL_PRIMARY_DISPLAY}</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Quick WhatsApp Message Builder Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-white border border-[#0D3B18]/15 p-6 sm:p-8 soft-elevation">
                  <div className="flex items-center gap-3 pb-4 border-b border-[#0D3B18]/10">
                    <span className="w-11 h-11 rounded-2xl bg-[#117A2F]/12 text-[#117A2F] flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-6 h-6" />
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#0F2614]">
                        Message Us on WhatsApp
                      </h3>
                      <p className="text-xs sm:text-sm text-[#3A4E3E] tabular-nums">
                        Direct chat with nursery team · {WHATSAPP_DISPLAY}
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleWhatsAppEnquirySubmit} className="mt-5 space-y-5">
                    <div>
                      <span className="block text-sm font-semibold text-[#132316] mb-2.5">
                        What are you looking for today?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {ENQUIRY_TOPICS.map((topic) => {
                          const active = selectedTopics.includes(topic);
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => toggleTopic(topic)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#0D3B18] text-white border-[#0D3B18]'
                                  : 'bg-[#F7F5EE] text-[#1D3521] border-[#0D3B18]/15 hover:bg-[#ECE8DA]'
                              }`}
                            >
                              {active && <Check className="w-3.5 h-3.5 text-[#A4E44E]" />}
                              <span>{topic}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="whatsapp-note"
                        className="block text-sm font-semibold text-[#132316] mb-2"
                      >
                        Specific plants, pot sizes, or quantity (optional)
                      </label>
                      <textarea
                        id="whatsapp-note"
                        rows={3}
                        value={customerNote}
                        onChange={(e) => setCustomerNote(e.target.value)}
                        placeholder="e.g. Need 4 tall Areca palms with white ceramic pots for our new home porch, plus 20 kg vermicompost..."
                        className="w-full rounded-xl bg-[#F7F5EE] border border-[#0D3B18]/20 px-3.5 py-3 text-sm text-[#132316] placeholder:text-[#5B6E5E] focus:bg-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#117A2F] hover:bg-[#0D6225] active:scale-[0.99] text-white font-bold text-base shadow-sm transition-all cursor-pointer tabular-nums"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      <span>Start WhatsApp Chat ({WHATSAPP_DISPLAY})</span>
                    </button>

                    <p className="text-xs text-center text-[#3A4E3E]">
                      Opens WhatsApp directly with your selected items pre-filled.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer featuring both Wide Logo & Heritage Circular Emblem */}
      <footer className="bg-[#ECE8DA] border-t border-[#0D3B18]/12 pt-12 pb-24 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-[#0D3B18]/12 items-start">
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src="/images/logo-stamp.jpg"
                  alt="The Plants Market Circular Emblem"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#0B5E1E]/30 shrink-0"
                />
                <img
                  src="/images/logo-wide.png"
                  alt="The Plants Market Wide Logo"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-[#3A4E3E] max-w-md leading-relaxed">
                Sri Ganganagar&apos;s trusted nursery and gardening store for indoor &amp; outdoor
                plants, ceramic &amp; clay planters, designer stands, wholesale organic fertilizers,
                and home garden styling.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-bold text-[#0F2614]">Store &amp; Contact</p>
              <p className="text-[#3A4E3E]">
                Near Park Avenue Colony, Padampur Road, Sri Ganganagar, Rajasthan – 335001
              </p>
              <p className="tabular-nums">
                <a href={CALL_PRIMARY_TEL} className="font-semibold text-[#0F2614] hover:text-[#117A2F]">
                  Call: +91-8387010001
                </a>
              </p>
              <p className="tabular-nums">
                <a href={CALL_SECONDARY_TEL} className="font-semibold text-[#0F2614] hover:text-[#117A2F]">
                  WhatsApp / Call: {WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-bold text-[#0F2614]">Connect With Us</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#223926] hover:text-[#117A2F] font-medium"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#C13584]" />
                    <span>@theplantsmarket_sgnr</span>
                  </a>
                </li>
                <li>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#223926] hover:text-[#117A2F] font-medium"
                  >
                    <FacebookIcon className="w-4 h-4 text-[#1877F2]" />
                    <span>facebook.com/ThePlantsMarket</span>
                  </a>
                </li>
                <li>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#223926] hover:text-[#117A2F] font-medium"
                  >
                    <YouTubeIcon className="w-4 h-4 text-[#FF0000]" />
                    <span>@ThePlantsMarket</span>
                  </a>
                </li>
                <li>
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#223926] hover:text-[#117A2F] font-medium"
                  >
                    <MapPin className="w-4 h-4 text-[#0B5E1E]" />
                    <span>Google Maps Directions</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#3A4E3E]">
            <p>© {new Date().getFullYear()} The Plants Market, Sri Ganganagar. Green India... Green Future...</p>
            <p>Open Daily 8:00 AM – 8:00 PM · Padampur Road, Rajasthan</p>
          </div>
        </div>
      </footer>

      {/* Floating Direct WhatsApp Action Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${WHATSAPP_DISPLAY}`}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2.5 px-4 sm:px-5 py-3.5 rounded-full bg-[#117A2F] hover:bg-[#0C6124] active:scale-95 text-white font-bold text-sm shadow-xl border border-white/20 transition-all tabular-nums"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
