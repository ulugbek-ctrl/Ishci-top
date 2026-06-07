import React, { useEffect, useMemo, useState } from "react";
import Award from "lucide-react/dist/esm/icons/award.js";
import BadgeCheck from "lucide-react/dist/esm/icons/badge-check.js";
import Bell from "lucide-react/dist/esm/icons/bell.js";
import Bolt from "lucide-react/dist/esm/icons/bolt.js";
import CalendarClock from "lucide-react/dist/esm/icons/calendar-clock.js";
import Check from "lucide-react/dist/esm/icons/check.js";
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right.js";
import Clock3 from "lucide-react/dist/esm/icons/clock-3.js";
import Droplets from "lucide-react/dist/esm/icons/droplets.js";
import Filter from "lucide-react/dist/esm/icons/filter.js";
import Hammer from "lucide-react/dist/esm/icons/hammer.js";
import Heart from "lucide-react/dist/esm/icons/heart.js";
import Home from "lucide-react/dist/esm/icons/home.js";
import LockKeyhole from "lucide-react/dist/esm/icons/lock-keyhole.js";
import MapPin from "lucide-react/dist/esm/icons/map-pin.js";
import Menu from "lucide-react/dist/esm/icons/menu.js";
import MessageCircle from "lucide-react/dist/esm/icons/message-circle.js";
import Phone from "lucide-react/dist/esm/icons/phone.js";
import Search from "lucide-react/dist/esm/icons/search.js";
import Send from "lucide-react/dist/esm/icons/send.js";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check.js";
import SlidersHorizontal from "lucide-react/dist/esm/icons/sliders-horizontal.js";
import Snowflake from "lucide-react/dist/esm/icons/snowflake.js";
import Sofa from "lucide-react/dist/esm/icons/sofa.js";
import Sparkles from "lucide-react/dist/esm/icons/sparkles.js";
import Star from "lucide-react/dist/esm/icons/star.js";
import UserRound from "lucide-react/dist/esm/icons/user-round.js";
import WalletCards from "lucide-react/dist/esm/icons/wallet-cards.js";
import Wrench from "lucide-react/dist/esm/icons/wrench.js";
import X from "lucide-react/dist/esm/icons/x.js";
import Zap from "lucide-react/dist/esm/icons/zap.js";

const STORAGE_KEYS = {
  profile: "usta-pro.profile",
  requests: "usta-pro.requests",
  messages: "usta-pro.messages",
  ratings: "usta-pro.ratings",
  favorites: "usta-pro.favorites",
};

const navPages = [
  { id: "home", label: "Bosh sahifa" },
  { id: "services", label: "Xizmatlar" },
  { id: "masters", label: "Ustalar" },
  { id: "booking", label: "Buyurtma" },
  { id: "offers", label: "Javoblar" },
];

const categories = [
  {
    id: "all",
    label: "Hammasi",
    icon: Sparkles,
    image: "/usta-pro-hero.png",
    summary: "Barcha maishiy xizmatlar",
    count: "520+ usta",
  },
  {
    id: "santexnik",
    label: "Santexnik",
    icon: Droplets,
    image: "/work-santexnik.png",
    summary: "Kran, truba, sifon va suv oqishi",
    count: "96 usta",
  },
  {
    id: "elektrik",
    label: "Elektrik",
    icon: Zap,
    image: "/work-elektrik.png",
    summary: "Rozetka, avtomat, sim va chiroqlar",
    count: "88 usta",
  },
  {
    id: "konditsioner",
    label: "Konditsioner",
    icon: Snowflake,
    image: "/work-konditsioner.png",
    summary: "Montaj, freon, tozalash va servis",
    count: "54 usta",
  },
  {
    id: "remont",
    label: "Remont",
    icon: Hammer,
    image: "/work-remont.png",
    summary: "Mayda ta'mir, bo'yoq va brigada ishlari",
    count: "140 usta",
  },
  {
    id: "mebel",
    label: "Mebel",
    icon: Sofa,
    image: "/work-mebel.png",
    summary: "Shkaf, oshxona, stol va o'lchov",
    count: "62 usta",
  },
];

const districts = ["Toshkent", "Chilonzor", "Yunusobod", "Sergeli", "Mirzo Ulug'bek", "Olmazor"];

const quickRequests = [
  { text: "Kran oqyapti", service: "santexnik" },
  { text: "Rozetka ishlamayapti", service: "elektrik" },
  { text: "Konditsioner servis", service: "konditsioner" },
  { text: "Mebel yig'ish", service: "mebel" },
];

const initialMasters = [
  {
    id: "azizbek",
    name: "Azizbek Tursunov",
    category: "santexnik",
    title: "Santexnik usta",
    district: "Chilonzor",
    rating: 4.9,
    reviews: 128,
    jobs: 186,
    response: "12 daqiqa",
    price: "120 000 so'mdan",
    phone: "+998901234567",
    verified: true,
    available: "Bugun 18:00 gacha",
    tags: ["Kafolat", "Tez chiqish", "Toza ish"],
    works: ["Kran almashtirish", "Truba oqishini yopish", "Sifon va unitaz montaji"],
    intro: "Assalomu alaykum, men Azizbek. 7 yildan beri santexnika ishlarini qilaman.",
    reply:
      "Kran oqishi yoki truba muammosiga bugun borib ko'ra olaman. Kichik ishlar 120 000 so'mdan boshlanadi, kerak bo'lsa zapchast ham olib boraman.",
    image: "/work-santexnik.png",
    accent: "#0f9f7a",
  },
  {
    id: "jasur",
    name: "Jasur Qodirov",
    category: "elektrik",
    title: "Elektrik va smart uy",
    district: "Yunusobod",
    rating: 4.8,
    reviews: 154,
    jobs: 241,
    response: "18 daqiqa",
    price: "150 000 so'mdan",
    phone: "+998935550044",
    verified: true,
    available: "24/7 navbatchi",
    tags: ["24/7", "Diagnostika", "Shoshilinch"],
    works: ["Rozetka va avtomat", "Qisqa tutashuv", "Chiroq va lyustra"],
    intro: "Salom, men Jasur. Elektrik ishlarda diagnostika va xavfsiz ulashga e'tibor beraman.",
    reply:
      "Rozetka, avtomat yoki chiroq muammosi bo'lsa, avval diagnostika qilaman. Chiqish 150 000 so'mdan, shoshilinch chaqiruv ham bor.",
    image: "/work-elektrik.png",
    accent: "#d99516",
  },
  {
    id: "shavkat",
    name: "Shavkat Nabiyev",
    category: "santexnik",
    title: "Santexnik va avariya chaqiruv",
    district: "Yunusobod",
    rating: 4.8,
    reviews: 91,
    jobs: 137,
    response: "15 daqiqa",
    price: "130 000 so'mdan",
    phone: "+998936661212",
    verified: true,
    available: "Bugun 21:00 gacha",
    tags: ["Avariya", "Kran", "Truba"],
    works: ["Kran buzilishi", "Suv sizishi", "Vanna va oshxona ta'miri"],
    intro: "Salom, men Shavkat. Suv sizishi va shoshilinch santexnika ishlariga chiqaman.",
    reply:
      "Kran buzilishi yoki suv sizishi bo'lsa, joyida tekshirib darrov tuzataman. Chiqish 130 000 so'mdan, detal kerak bo'lsa oldindan aytaman.",
    image: "/work-santexnik.png",
    accent: "#14a38b",
  },
  {
    id: "diyor",
    name: "Diyor Rahimov",
    category: "konditsioner",
    title: "Konditsioner servis",
    district: "Mirzo Ulug'bek",
    rating: 5.0,
    reviews: 88,
    jobs: 119,
    response: "25 daqiqa",
    price: "180 000 so'mdan",
    phone: "+998977770011",
    verified: true,
    available: "Ertaga 09:00 dan",
    tags: ["Freon", "Montaj", "Servis"],
    works: ["Freon to'ldirish", "Tozalash", "Montaj va demontaj"],
    intro: "Assalomu alaykum, men Diyor. Konditsioner montaji va servisida ishlayman.",
    reply:
      "Konditsioner sovutmayotgan bo'lsa, gaz bosimi va filtrni tekshiraman. Servis 180 000 so'mdan, freon alohida hisoblanadi.",
    image: "/work-konditsioner.png",
    accent: "#2563eb",
  },
  {
    id: "murod",
    name: "Murod Ergashev",
    category: "remont",
    title: "Uy remonti brigadasi",
    district: "Sergeli",
    rating: 4.7,
    reviews: 196,
    jobs: 302,
    response: "35 daqiqa",
    price: "Kelishiladi",
    phone: "+998998889900",
    verified: true,
    available: "Smeta bilan chiqadi",
    tags: ["Smeta", "Brigada", "Material"],
    works: ["Santexnika joyi ochish", "Plitka va bo'yoq", "Xona ta'miri"],
    intro: "Salom, men Murod. Brigadam bilan uy remonti va mayda ta'mirlarni qilamiz.",
    reply:
      "Ish hajmini ko'rib smeta beramiz. Mayda ta'mir kelishiladi, katta ishlar uchun material va vaqtni alohida yozib beraman.",
    image: "/work-remont.png",
    accent: "#dc4c44",
  },
  {
    id: "sardor",
    name: "Sardor Karimov",
    category: "mebel",
    title: "Mebel yig'ish va ta'mir",
    district: "Toshkent",
    rating: 4.9,
    reviews: 74,
    jobs: 96,
    response: "20 daqiqa",
    price: "100 000 so'mdan",
    phone: "+998946667788",
    verified: false,
    available: "Bugun bo'sh vaqti bor",
    tags: ["Oshxona", "Shkaf", "O'lchov"],
    works: ["Shkaf yig'ish", "Oshxona mebeli", "Petlya va rels ta'miri"],
    intro: "Assalomu alaykum, men Sardor. Mebel yig'ish, sozlash va ta'mir ishlari qilaman.",
    reply:
      "Shkaf yoki oshxona mebeli bo'lsa, rasmini yuboring. Oddiy yig'ish 100 000 so'mdan boshlanadi, murakkab ish joyida kelishiladi.",
    image: "/work-mebel.png",
    accent: "#7c3aed",
  },
  {
    id: "akmal",
    name: "Akmal Sobirov",
    category: "remont",
    title: "Mayda ta'mir va bo'yoq",
    district: "Olmazor",
    rating: 4.6,
    reviews: 62,
    jobs: 81,
    response: "22 daqiqa",
    price: "90 000 so'mdan",
    phone: "+998909007070",
    verified: false,
    available: "Hafta ichi 10:00 dan",
    tags: ["Bo'yoq", "Shpaklyovka", "Mayda ish"],
    works: ["Devorga bo'yoq", "Shpaklyovka", "Mayda ta'mir"],
    intro: "Salom, men Akmal. Mayda ta'mir, bo'yoq va pardoz ishlarini olaman.",
    reply:
      "Kichik ta'mirga tez chiqaman. Ish 90 000 so'mdan boshlanadi, devor yoki joy rasmini yuborsangiz aniqroq aytaman.",
    image: "/work-remont.png",
    accent: "#0891b2",
  },
];

const onboardingSteps = ["Xizmatni tanlang", "Muammoni yozing", "Ustaning javobini oling"];

const fallbackProfile = {
  name: "",
  phone: "",
  district: "Toshkent",
  role: "client",
  service: "all",
};

const defaultBooking = {
  name: "",
  phone: "",
  service: "santexnik",
  district: "Toshkent",
  note: "",
};

function readStoredValue(key, fallback) {
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => readStoredValue(key, fallback));

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatTime() {
  return new Intl.DateTimeFormat("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

function createId() {
  return window.crypto?.randomUUID?.() ?? `request-${Date.now()}`;
}

function getCategory(id) {
  return categories.find((item) => item.id === id) ?? categories[0];
}

function formatPhone(phone) {
  const digits = phone.replace(/\D/g, "");

  if (digits.length === 12 && digits.startsWith("998")) {
    return `+${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(10)}`;
  }

  return phone;
}

function inferServiceFromText(text) {
  const value = text.toLowerCase();

  if (/(kran|truba|suv|sifon|unitaz|rakovina|vanna)/.test(value)) {
    return "santexnik";
  }

  if (/(rozetka|svet|chiroq|elektr|avtomat|sim)/.test(value)) {
    return "elektrik";
  }

  if (/(konditsioner|freon|split|sovut)/.test(value)) {
    return "konditsioner";
  }

  if (/(mebel|shkaf|stol|oshxona garnitur|petlya)/.test(value)) {
    return "mebel";
  }

  if (/(remont|bo'yoq|boyoq|shpaklyovka|plitka|ta'mir|tamir)/.test(value)) {
    return "remont";
  }

  return null;
}

function getDefaultChatMessages(contact) {
  return [
    {
      from: "master",
      text: `${contact.intro} ${contact.reply} Telefonim: ${formatPhone(contact.phone)}.`,
      time: "09:20",
    },
  ];
}

function buildMasterReply(master, request) {
  const serviceLabel = getCategory(request.service).label.toLowerCase();
  const problem = request.note ? ` "${request.note}"` : "";

  return `${master.name.split(" ")[0]} yozdi: ${serviceLabel} bo'yicha${problem} muammoingizni ko'ra olaman. ${master.reply} Telefon: ${formatPhone(master.phone)}.`;
}

function getMatchingMasters(request, masters) {
  const categoryPool =
    !request || request.service === "all" ? masters : masters.filter((master) => master.category === request.service);
  const districtPool = categoryPool.filter(
    (master) => !request?.district || request.district === "Toshkent" || master.district === request.district,
  );
  const pool = districtPool.length >= 2 ? districtPool : categoryPool;

  return pool.slice(0, 4);
}

function App() {
  const [profile, setProfile] = usePersistentState(STORAGE_KEYS.profile, fallbackProfile);
  const [requests, setRequests] = usePersistentState(STORAGE_KEYS.requests, []);
  const [messageStore, setMessageStore] = usePersistentState(STORAGE_KEYS.messages, {});
  const [ratings, setRatings] = usePersistentState(STORAGE_KEYS.ratings, {});
  const [favorites, setFavorites] = usePersistentState(STORAGE_KEYS.favorites, []);

  const [activePage, setActivePage] = useState("home");
  const [activeCategory, setActiveCategory] = useState(profile.service || "all");
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState(profile.district || "Toshkent");
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(!profile.phone);
  const [booking, setBooking] = useState(() => ({
    ...defaultBooking,
    name: profile.name || "",
    phone: profile.phone || "",
    district: profile.district || "Toshkent",
    service: profile.service === "all" ? "santexnik" : profile.service || "santexnik",
  }));
  const [selectedMasterId, setSelectedMasterId] = useState(initialMasters[0].id);
  const [selectedRequestId, setSelectedRequestId] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatDraft, setChatDraft] = useState("");
  const [toast, setToast] = useState("");

  const selectedContact = initialMasters.find((master) => master.id === selectedMasterId) ?? initialMasters[0];
  const selectedRequest = requests.find((request) => request.id === selectedRequestId) ?? requests[0] ?? null;
  const isRegistered = Boolean(profile.phone);
  const chatMessages = messageStore[selectedContact.id] ?? getDefaultChatMessages(selectedContact);
  const savedRequests = requests.slice(0, 4);
  const profileName = profile.name || "Mehmon";

  const mastersWithRatings = useMemo(
    () =>
      initialMasters.map((master) => {
        const userRating = ratings[master.id];

        if (!userRating) {
          return master;
        }

        const rating = ((master.rating * master.reviews + userRating) / (master.reviews + 1)).toFixed(1);
        return {
          ...master,
          rating,
          reviews: master.reviews + 1,
        };
      }),
    [ratings],
  );

  const filteredMasters = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return mastersWithRatings.filter((master) => {
      const categoryMatch = activeCategory === "all" || master.category === activeCategory;
      const districtMatch = district === "Toshkent" || master.district === district;
      const queryMatch =
        normalizedQuery.length === 0 ||
        [master.name, master.title, master.category, master.district, master.available, ...master.tags, ...master.works]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return categoryMatch && districtMatch && queryMatch;
    });
  }, [activeCategory, district, mastersWithRatings, query]);

  const requestOffers = useMemo(() => {
    if (!selectedRequest) {
      return [];
    }

    if (selectedRequest.offerIds?.length) {
      return selectedRequest.offerIds
        .map((id) => mastersWithRatings.find((master) => master.id === id))
        .filter(Boolean);
    }

    return getMatchingMasters(selectedRequest, mastersWithRatings);
  }, [mastersWithRatings, selectedRequest]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activePage, filteredMasters.length, requests.length]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [activePage]);

  function showToast(message) {
    setToast(message);
  }

  function navigate(page) {
    setActivePage(page);
    setMenuOpen(false);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
  }

  function selectCategory(categoryId, page = "masters") {
    setActiveCategory(categoryId);
    setProfile((current) => ({ ...current, service: categoryId }));

    if (categoryId !== "all") {
      setBooking((current) => ({ ...current, service: categoryId }));
    }

    navigate(page);
  }

  function handleProfileSubmit(event) {
    event.preventDefault();
    setProfile((current) => ({
      ...current,
      ...profile,
      name: profile.name.trim() || "USTA PRO foydalanuvchisi",
      phone: profile.phone.trim(),
      district,
      service: activeCategory,
    }));
    setBooking((current) => ({
      ...current,
      name: profile.name.trim() || current.name,
      phone: profile.phone.trim() || current.phone,
      district,
      service: activeCategory === "all" ? current.service : activeCategory,
    }));
    setAuthOpen(false);
    showToast("Profil saqlandi. Buyurtmalar va chatlar shu profilga ulanadi.");
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    const normalizedBooking = {
      ...booking,
      service: inferServiceFromText(booking.note) ?? booking.service,
    };
    const serviceLabel = getCategory(normalizedBooking.service).label;
    const createdAt = formatTime();
    const baseRequest = {
      id: createId(),
      ...normalizedBooking,
      status: "Ustalar javob berdi",
      createdAt,
    };
    const offerMasters = getMatchingMasters(baseRequest, mastersWithRatings);
    const nextRequest = {
      ...baseRequest,
      offerIds: offerMasters.map((master) => master.id),
      status: `${offerMasters.length} ta usta javob berdi`,
    };

    setRequests((current) => [nextRequest, ...current].slice(0, 8));
    setSelectedRequestId(nextRequest.id);
    setSelectedMasterId(offerMasters[0]?.id ?? initialMasters[0].id);
    setMessageStore((current) => {
      const next = { ...current };

      offerMasters.forEach((master) => {
        const starter = next[master.id] ?? getDefaultChatMessages(master);
        next[master.id] = [
          ...starter,
          {
            from: "client",
            text: `Menga ${serviceLabel.toLowerCase()} kerak. ${normalizedBooking.note}. Hudud: ${normalizedBooking.district}. Telefon: ${normalizedBooking.phone}.`,
            time: createdAt,
          },
          {
            from: "master",
            text: buildMasterReply(master, nextRequest),
            time: createdAt,
          },
        ].slice(-14);
      });

      return next;
    });
    setBooking((current) => ({ ...current, service: normalizedBooking.service, note: "" }));
    setActiveCategory(normalizedBooking.service);
    setChatOpen(false);
    setActivePage("offers");
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
    showToast("Buyurtma ustalarga yuborildi. Javoblar ochildi.");
  }

  function handleQuickRequest(item) {
    setBooking((current) => ({ ...current, note: item.text, service: item.service }));
    setActiveCategory(item.service);
    navigate("booking");
  }

  function openChat(masterId) {
    setSelectedMasterId(masterId);
    setChatOpen(true);
  }

  function openRequest(requestId) {
    setSelectedRequestId(requestId);
    navigate("offers");
  }

  function sendMessage(event) {
    event.preventDefault();
    const text = chatDraft.trim();

    if (!text) {
      return;
    }

    const nextMessages = [
      ...(messageStore[selectedContact.id] ?? chatMessages),
      { from: "client", text, time: formatTime() },
      {
        from: "master",
        text: `${selectedContact.name.split(" ")[0]}: xabarni oldim. ${selectedContact.price} boshlanadi, rasm yoki aniq manzil yuborsangiz vaqtni kelishamiz. Telefonim: ${formatPhone(selectedContact.phone)}.`,
        time: formatTime(),
      },
    ];

    setMessageStore((current) => ({ ...current, [selectedContact.id]: nextMessages }));
    setChatDraft("");
    showToast("Xabar usta chatida saqlandi.");
  }

  function rateMaster(masterId, value) {
    setRatings((current) => ({ ...current, [masterId]: value }));
    showToast(`${value} yulduzli baho saqlandi.`);
  }

  function toggleFavorite(masterId) {
    setFavorites((current) =>
      current.includes(masterId) ? current.filter((id) => id !== masterId) : [masterId, ...current],
    );
  }

  function renderPageHeading(icon, eyebrow, title, action) {
    const Icon = icon;

    return (
      <div className="page-heading reveal is-visible">
        <div>
          <p className="eyebrow">
            <Icon size={16} aria-hidden="true" />
            {eyebrow}
          </p>
          <h1>{title}</h1>
        </div>
        {action}
      </div>
    );
  }

  function renderMasterCard(master, index, variant = "catalog") {
    return (
      <article
        className={variant === "offer" ? "offer-card reveal" : "master-card reveal"}
        key={master.id}
        style={{ "--accent": master.accent, "--delay": `${index * 70}ms` }}
      >
        <div className="card-image">
          <img src={master.image} alt={`${master.title} ishlari`} />
          <span>{getCategory(master.category).label}</span>
        </div>

        <div className="master-topline">
          <div className="avatar" aria-hidden="true">
            {getInitials(master.name)}
          </div>
          <div>
            <h3>{master.name}</h3>
            <p>{master.title}</p>
          </div>
          <button
            className={favorites.includes(master.id) ? "favorite-button is-active" : "favorite-button"}
            type="button"
            aria-label={`${master.name} ni sevimlilarga qo'shish`}
            onClick={() => toggleFavorite(master.id)}
          >
            <Heart size={18} fill={favorites.includes(master.id) ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="trust-row">
          <span className="rating">
            <Star size={16} fill="currentColor" aria-hidden="true" />
            {master.rating}
          </span>
          <span>{master.reviews} sharh</span>
          {master.verified && (
            <span className="verified">
              <Check size={14} aria-hidden="true" />
              Tekshirildi
            </span>
          )}
        </div>

        {variant === "offer" && selectedRequest ? (
          <p className="master-reply">{buildMasterReply(master, selectedRequest)}</p>
        ) : (
          <p className="master-intro">{master.intro}</p>
        )}

        <div className="work-list">
          {master.works.map((work) => (
            <span key={work}>{work}</span>
          ))}
        </div>

        <div className="master-meta">
          <span>
            <MapPin size={15} aria-hidden="true" />
            {master.district}
          </span>
          <span>
            <Clock3 size={15} aria-hidden="true" />
            {master.response}
          </span>
          <span>
            <Bolt size={15} aria-hidden="true" />
            {master.jobs} ish
          </span>
        </div>

        <div className="rate-row" aria-label={`${master.name} uchun baho`}>
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              className={Number(ratings[master.id] ?? 0) >= value ? "star-button is-active" : "star-button"}
              type="button"
              aria-label={`${value} yulduz berish`}
              onClick={() => rateMaster(master.id, value)}
            >
              <Star size={17} fill="currentColor" aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="card-footer">
          <div>
            <span className="price-label">{variant === "offer" ? "Usta yozgan narx" : "Boshlanish narxi"}</span>
            <strong>{master.price}</strong>
            <a className="phone-line" href={`tel:${master.phone}`}>
              {formatPhone(master.phone)}
            </a>
          </div>
          <div className="card-actions">
            <button className="chat-button" type="button" onClick={() => openChat(master.id)}>
              <MessageCircle size={18} aria-hidden="true" />
              <span>Chat</span>
            </button>
            <a className="call-button" href={`tel:${master.phone}`} aria-label={`${master.name} ga qo'ng'iroq qilish`}>
              <Phone size={18} aria-hidden="true" />
              <span>Qo'ng'iroq</span>
            </a>
          </div>
        </div>
      </article>
    );
  }

  function renderHome() {
    return (
      <>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-backdrop" />
          <div className="hero-content reveal is-visible">
            <div className="hero-labels">
              <p className="eyebrow">
                <ShieldCheck size={16} aria-hidden="true" />
                Tekshirilgan ustalar xizmati
              </p>
              <span className="live-chip">
                <span aria-hidden="true" />
                38 usta hozir online
              </span>
            </div>

            <h1 id="hero-title">USTA PRO</h1>
            <p className="hero-copy">Kerakli xizmatni tanlang, muammoni yozing va javobni operator emas, haqiqiy ustalardan oling.</p>

            <form className="search-panel" onSubmit={(event) => event.preventDefault()}>
              <label className="search-field">
                <Search size={20} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Masalan: elektrik, santexnik, mebel"
                  aria-label="Usta yoki xizmat qidirish"
                />
              </label>

              <label className="select-field">
                <MapPin size={19} aria-hidden="true" />
                <select
                  value={district}
                  onChange={(event) => {
                    setDistrict(event.target.value);
                    setProfile((current) => ({ ...current, district: event.target.value }));
                    setBooking((current) => ({ ...current, district: event.target.value }));
                  }}
                  aria-label="Hududni tanlash"
                >
                  {districts.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <button className="primary-action" type="button" onClick={() => navigate("masters")}>
                <span>Usta topish</span>
                <ChevronRight size={19} aria-hidden="true" />
              </button>
            </form>

            <div className="quick-request-row" aria-label="Tezkor buyurtma shablonlari">
              {quickRequests.map((item) => (
                <button key={item.text} type="button" onClick={() => handleQuickRequest(item)}>
                  {item.text}
                </button>
              ))}
            </div>

            <div className="hero-metrics" aria-label="USTA PRO ko'rsatkichlari">
              <div className="metric">
                <strong>520+</strong>
                <span>tekshirilgan usta</span>
              </div>
              <div className="metric">
                <strong>18 daq</strong>
                <span>o'rtacha javob</span>
              </div>
              <div className="metric">
                <strong>{requests.length || "4.9"}</strong>
                <span>{requests.length ? "saqlangan buyurtma" : "mijoz bahosi"}</span>
              </div>
            </div>
          </div>

          <div className="hero-visual reveal is-visible" aria-label="Usta ishlaridan namunalar">
            <div className="visual-main">
              <img src="/work-santexnik.png" alt="Santexnik ish jarayoni" />
              <div className="floating-offer">
                <span>Azizbek yozdi</span>
                <strong>120 000 so'mdan</strong>
                <p>Kran oqishini bugun tuzataman.</p>
              </div>
            </div>
            <div className="visual-grid">
              {categories.slice(2, 5).map((item) => (
                <button key={item.id} type="button" onClick={() => selectCategory(item.id)}>
                  <img src={item.image} alt={item.summary} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="home-command-strip reveal">
          <div>
            <span className="panel-icon">
              <Home size={18} aria-hidden="true" />
            </span>
            <strong>Bo'limlar alohida</strong>
            <p>Xizmatlar, ustalar, buyurtma va javoblar endi alohida ochiladi.</p>
          </div>
          <div>
            <span className="panel-icon amber">
              <MessageCircle size={18} aria-hidden="true" />
            </span>
            <strong>Usta javob beradi</strong>
            <p>Buyurtmadan keyin narx, telefon va ish tajribasi ustadan chiqadi.</p>
          </div>
          <div>
            <span className="panel-icon blue">
              <BadgeCheck size={18} aria-hidden="true" />
            </span>
            <strong>Taklif kartalari</strong>
            <p>Har bir ustaning ishlari, reytingi va telefoni chiroyli kartada.</p>
          </div>
        </section>
      </>
    );
  }

  function renderServices() {
    return (
      <section className="page-panel services-page" aria-labelledby="services-title">
        {renderPageHeading(Filter, "Xizmatlar", "Kerakli yo'nalishni tanlang")}
        <div className="service-gallery">
          {categories.map(({ id, label, icon: Icon, image, summary, count }, index) => (
            <article className="service-card reveal" key={id} style={{ "--delay": `${index * 70}ms` }}>
              <img src={image} alt={summary} />
              <div className="service-card-body">
                <div className="service-icon">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h2>{label}</h2>
                <p>{summary}</p>
                <div className="service-card-footer">
                  <span>{count}</span>
                  <button type="button" onClick={() => selectCategory(id)}>
                    <span>Ko'rish</span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function renderMasters() {
    return (
      <section className="page-panel masters-section" aria-labelledby="masters-title">
        {renderPageHeading(
          BadgeCheck,
          "Ustalar",
          "Sizga mos ustalar",
          <span className="result-count">{filteredMasters.length} ta natija</span>,
        )}

        <div className="filter-bar reveal">
          <label className="search-field">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Usta, xizmat yoki ish turi"
              aria-label="Usta qidirish"
            />
          </label>
          <label className="select-field">
            <MapPin size={18} aria-hidden="true" />
            <select value={district} onChange={(event) => setDistrict(event.target.value)} aria-label="Hudud">
              {districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="category-tabs reveal" role="tablist" aria-label="Usta kategoriyalari">
          {categories.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={activeCategory === id ? "category-tab is-active" : "category-tab"}
              type="button"
              role="tab"
              aria-selected={activeCategory === id}
              onClick={() => selectCategory(id, "masters")}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="masters-grid">
          {filteredMasters.length > 0 ? (
            filteredMasters.map((master, index) => renderMasterCard(master, index))
          ) : (
            <div className="empty-state reveal">
              <Search size={28} aria-hidden="true" />
              <h3>Bu tanlov bo'yicha usta topilmadi</h3>
              <p>Boshqa xizmat yoki hududni tanlab ko'ring.</p>
            </div>
          )}
        </div>
      </section>
    );
  }

  function renderBooking() {
    return (
      <section className="page-panel booking-page" aria-labelledby="booking-title">
        {renderPageHeading(CalendarClock, "Buyurtma", "Muammoni ustalarga yuboring")}
        <div className="booking-layout">
          <div className="booking-story reveal">
            <div className="story-image">
              <img src={getCategory(booking.service).image} alt={`${getCategory(booking.service).label} xizmati`} />
            </div>
            <div className="step-list">
              {onboardingSteps.map((step, index) => (
                <div className="step-item" key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
            {savedRequests.length > 0 && (
              <div className="saved-box">
                <strong>Oxirgi buyurtmalar</strong>
                {savedRequests.map((request) => (
                  <button key={request.id} type="button" onClick={() => openRequest(request.id)}>
                    <span>{request.createdAt}</span>
                    <p>{request.note || getCategory(request.service).label}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="phone-form reveal" onSubmit={handleBookingSubmit}>
            <label>
              <span>Ismingiz</span>
              <input
                type="text"
                value={booking.name}
                onChange={(event) => setBooking((current) => ({ ...current, name: event.target.value }))}
                placeholder="Masalan: Akmal"
                required
              />
            </label>
            <label>
              <span>Telefon raqam</span>
              <input
                type="tel"
                value={booking.phone}
                onChange={(event) => setBooking((current) => ({ ...current, phone: event.target.value }))}
                placeholder="+998 90 123 45 67"
                required
              />
            </label>
            <label>
              <span>Xizmat</span>
              <select
                value={booking.service}
                onChange={(event) => {
                  setBooking((current) => ({ ...current, service: event.target.value }));
                  setActiveCategory(event.target.value);
                }}
              >
                {categories
                  .filter((item) => item.id !== "all")
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              <span>Hudud</span>
              <select
                value={booking.district}
                onChange={(event) => {
                  setBooking((current) => ({ ...current, district: event.target.value }));
                  setDistrict(event.target.value);
                }}
              >
                {districts.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="wide-field">
              <span>Muammo haqida yozing</span>
              <textarea
                value={booking.note}
                onChange={(event) => setBooking((current) => ({ ...current, note: event.target.value }))}
                placeholder="Masalan: oshxonadagi kran oqyapti, bugun kechki payt kerak"
                rows="4"
                required
              />
            </label>
            <button type="submit">
              <WalletCards size={18} aria-hidden="true" />
              <span>Ustalardan javob olish</span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  function renderOffers() {
    return (
      <section className="page-panel offers-page" aria-labelledby="offers-title">
        {renderPageHeading(MessageCircle, "Javoblar", "Ustalardan kelgan takliflar")}

        {!selectedRequest ? (
          <div className="empty-state reveal is-visible">
            <MessageCircle size={30} aria-hidden="true" />
            <h3>Hali buyurtma yo'q</h3>
            <p>Muammoni yozsangiz, mos ustalar shu yerda javob beradi.</p>
            <button className="primary-action compact" type="button" onClick={() => navigate("booking")}>
              <CalendarClock size={18} aria-hidden="true" />
              <span>Buyurtma berish</span>
            </button>
          </div>
        ) : (
          <div className="offers-layout">
            <aside className="request-sidebar reveal">
              <div className="request-sidebar-head">
                <Bell size={18} aria-hidden="true" />
                <strong>Buyurtmalar</strong>
              </div>
              {requests.map((request) => (
                <button
                  key={request.id}
                  className={selectedRequest.id === request.id ? "request-pill is-active" : "request-pill"}
                  type="button"
                  onClick={() => setSelectedRequestId(request.id)}
                >
                  <span>{request.createdAt}</span>
                  <strong>{request.note || getCategory(request.service).label}</strong>
                  <small>{request.status}</small>
                </button>
              ))}
            </aside>

            <div className="offer-column">
              <div className="problem-card reveal">
                <div>
                  <p className="eyebrow">
                    <SlidersHorizontal size={16} aria-hidden="true" />
                    {getCategory(selectedRequest.service).label}
                  </p>
                  <h2>{selectedRequest.note}</h2>
                  <p>
                    {selectedRequest.district} - {selectedRequest.phone ? formatPhone(selectedRequest.phone) : "Telefon kiritilmagan"}
                  </p>
                </div>
                <span>{selectedRequest.status}</span>
              </div>

              <div className="offers-grid">
                {requestOffers.map((master, index) => renderMasterCard(master, index, "offer"))}
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <button className="brand-mark" type="button" onClick={() => navigate("home")} aria-label="USTA PRO bosh sahifa">
          <span className="brand-icon">
            <Wrench size={20} aria-hidden="true" />
          </span>
          <span>USTA PRO</span>
        </button>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Asosiy menyu">
          {navPages.map((page) => (
            <button
              key={page.id}
              className={activePage === page.id ? "is-active" : ""}
              type="button"
              onClick={() => navigate(page.id)}
            >
              {page.label}
            </button>
          ))}
        </nav>

        <button className="header-profile" type="button" onClick={() => setAuthOpen(true)}>
          <UserRound size={18} aria-hidden="true" />
          <span>{isRegistered ? profileName : "Ro'yxatdan o'tish"}</span>
        </button>

        <button
          className="icon-button mobile-menu"
          type="button"
          aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main className={`page-surface page-${activePage}`}>
        {activePage === "home" && renderHome()}
        {activePage === "services" && renderServices()}
        {activePage === "masters" && renderMasters()}
        {activePage === "booking" && renderBooking()}
        {activePage === "offers" && renderOffers()}
      </main>

      <footer className="site-footer">
        <div>
          <strong>USTA PRO</strong>
          <span>Toshkent bo'ylab maishiy xizmatlar</span>
        </div>
        <div className="footer-actions">
          <button type="button" onClick={() => navigate("booking")}>
            Buyurtma
          </button>
          <a href="tel:+998901234567">+998 90 123 45 67</a>
        </div>
      </footer>

      {authOpen && (
        <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="auth-title">
          <div className="modal-card">
            <button className="modal-close" type="button" aria-label="Oynani yopish" onClick={() => setAuthOpen(false)}>
              <X size={20} aria-hidden="true" />
            </button>
            <p className="eyebrow">
              <Award size={16} aria-hidden="true" />
              Ro'yxatdan o'tish
            </p>
            <h2 id="auth-title">Profilingizni yarating</h2>
            <p className="modal-copy">Profil saqlansa, buyurtmalar, chatlar va tanlangan xizmatlar qayta ochilganda ham qoladi.</p>
            <form className="auth-form" onSubmit={handleProfileSubmit}>
              <label>
                <span>Ism</span>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Masalan: Abdulaziz"
                  required
                />
              </label>
              <label>
                <span>Telefon</span>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(event) => setProfile((current) => ({ ...current, phone: event.target.value }))}
                  placeholder="+998 90 123 45 67"
                  required
                />
              </label>
              <label>
                <span>Hudud</span>
                <select
                  value={profile.district || district}
                  onChange={(event) => {
                    setProfile((current) => ({ ...current, district: event.target.value }));
                    setDistrict(event.target.value);
                  }}
                >
                  {districts.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <div className="role-toggle" aria-label="Foydalanuvchi turi">
                <button
                  className={profile.role === "client" ? "is-active" : ""}
                  type="button"
                  onClick={() => setProfile((current) => ({ ...current, role: "client" }))}
                >
                  Mijoz
                </button>
                <button
                  className={profile.role === "master" ? "is-active" : ""}
                  type="button"
                  onClick={() => setProfile((current) => ({ ...current, role: "master" }))}
                >
                  Usta
                </button>
              </div>
              <button type="submit">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Profilni saqlash</span>
              </button>
            </form>
          </div>
        </div>
      )}

      <aside className={chatOpen ? "chat-drawer is-open" : "chat-drawer"} aria-hidden={!chatOpen}>
        <div className="drawer-head">
          <div className="avatar" aria-hidden="true">
            {getInitials(selectedContact.name)}
          </div>
          <div>
            <strong>{selectedContact.name}</strong>
            <span>{selectedContact.available}</span>
          </div>
          <button className="icon-button" type="button" aria-label="Chatni yopish" onClick={() => setChatOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <div className="proposal-box" style={{ "--accent": selectedContact.accent }}>
          <span>Usta taklifi</span>
          <strong>{selectedContact.price}</strong>
          <p>
            {selectedContact.response} ichida javob beradi - {formatPhone(selectedContact.phone)}
          </p>
        </div>
        <div className="message-list">
          {chatMessages.map((message, index) => (
            <div className={message.from === "client" ? "message is-client" : "message"} key={`${message.time}-${index}`}>
              <p>{message.text}</p>
              <span>{message.time}</span>
            </div>
          ))}
        </div>
        <form className="chat-form" onSubmit={sendMessage}>
          <input
            type="text"
            value={chatDraft}
            onChange={(event) => setChatDraft(event.target.value)}
            placeholder="Xabar yozing..."
            aria-label="Chat xabari"
          />
          <button type="submit" aria-label="Xabar yuborish">
            <Send size={18} aria-hidden="true" />
          </button>
        </form>
      </aside>

      {chatOpen && <button className="drawer-scrim" type="button" aria-label="Chatni yopish" onClick={() => setChatOpen(false)} />}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
