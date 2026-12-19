import React, { useState } from "react";

// Helper Google Ads Conversion Tracking (Ganti label konversi sesuai akun Google Ads Anda)
const trackKonversi = (jenisAksi) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-XXXXXXXXXX/CONVERSION_LABEL",
      event_category: "Lead",
      event_label: jenisAksi,
    });
  }
};

// Kumpulan Ikon Vektor SVG Seragam (Pengganti Seluruh Emoji)
const Icons = {
  Phone: ({ size = 16, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  WhatsApp: ({ size = 18, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
  Pin: ({ size = 14, color = "#1565C0" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Bolt: ({ size = 24, color = "#1565C0" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Wallet: ({ size = 24, color = "#1565C0" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  ),
  ShieldCheck: ({ size = 24, color = "#1565C0" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Leaf: ({ size = 24, color = "#1565C0" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  Truck: ({ size = 40, color = "#FFC107" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  ),
  Hose: ({ size = 40, color = "#FFC107" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 20h9" />
    </svg>
  ),
  Technician: ({ size = 40, color = "#FFC107" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
      <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
      <path d="M4 15v-3a6 6 0 0 1 6-6h0" />
      <path d="M14 6h0a6 6 0 0 1 6 6v3" />
    </svg>
  ),
  CheckCircle: ({ size = 48, color = "#25D366" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Send: ({ size = 16, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),
  ChevronDown: ({ size = 18, color = "#0A1628" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0A1628; --navy2: #132040; --blue: #1565C0; --blue-light: #1E88E5;
    --yellow: #FFC107; --yellow-dark: #F9A825; --gray-bg: #F4F6FA;
    --gray-light: #E8ECF4; --text: #0A1628; --text-muted: #5C6880;
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'IBM Plex Sans', sans-serif; }

  .btn-kuning {
    background: var(--yellow); color: var(--navy); border: none;
    cursor: pointer; font-family: 'IBM Plex Sans', sans-serif; font-weight: 600;
    transition: background 0.18s, transform 0.12s;
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  }
  .btn-kuning:hover { background: var(--yellow-dark); transform: scale(1.02); }
  .btn-kuning:active { transform: scale(0.98); }

  .btn-outline {
    background: transparent; border: 2px solid var(--yellow); color: var(--yellow);
    cursor: pointer; font-family: 'IBM Plex Sans', sans-serif; font-weight: 600;
    transition: all 0.18s;
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  }
  .btn-outline:hover { background: var(--yellow); color: var(--navy); }

  .nav-link {
    color: rgba(255,255,255,0.65); text-decoration: none;
    font-size: 14px; font-weight: 500; transition: color 0.18s; cursor: pointer;
  }
  .nav-link:hover { color: var(--yellow); }

  .card-layanan {
    background: white; border-radius: 16px; border: 1.5px solid var(--gray-light);
    padding: 24px 20px; transition: border-color 0.2s, transform 0.25s;
  }
  .card-layanan:hover { border-color: var(--blue-light); transform: translateY(-4px); }

  .card-testimoni {
    background: white; border-radius: 14px;
    border: 1.5px solid var(--gray-light); padding: 24px;
  }

  .card-galeri {
    background: white; border-radius: 16px; overflow: hidden;
    border: 1.5px solid var(--gray-light);
    transition: transform 0.2s, border-color 0.2s;
  }
  .card-galeri:hover { transform: translateY(-4px); border-color: var(--blue-light); }

  .card-kota {
    background: white; border: 1.5px solid var(--gray-light);
    border-radius: 16px; padding: 24px;
  }

  .chip-wilayah {
    background: #F4F6FA; border: 1px solid #E2E8F0;
    border-radius: 100px; padding: 6px 12px; font-size: 12px;
    font-weight: 600; color: var(--navy); cursor: pointer;
    display: inline-flex; align-items: center; gap: 5px;
    transition: border-color 0.18s, background 0.18s, transform 0.12s;
    font-family: 'IBM Plex Sans', sans-serif;
  }
  .chip-wilayah:hover {
    border-color: var(--blue-light); background: #E3EEFA; color: var(--blue); transform: translateY(-1px);
  }

  .faq-item {
    background: white; border: 1.5px solid var(--gray-light);
    border-radius: 14px; overflow: hidden; transition: border-color 0.18s;
  }
  .faq-item:hover { border-color: var(--blue-light); }

  .badge-darurat {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(255,193,7,0.15); border: 1px solid rgba(255,193,7,0.4);
    color: var(--yellow-dark); font-size: 11px; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    padding: 5px 12px; border-radius: 100px;
  }

  .grid-layanan { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .grid-galeri { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .grid-testimoni { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .grid-keunggulan { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .grid-footer { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 32px; }

  .stripe-bg {
    background-image: repeating-linear-gradient(
      -45deg, transparent, transparent 10px,
      rgba(255,255,255,0.03) 10px, rgba(255,255,255,0.03) 20px
    );
  }

  .icon-box {
    width: 48px; height: 48px; border-radius: 12px; background: #E3EEFA;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 14px;
  }

  .number-big {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(36px, 7vw, 64px);
    color: var(--yellow); line-height: 1;
  }

  .step-num {
    width: 36px; height: 36px; border-radius: 50%; background: var(--yellow);
    color: var(--navy); font-family: 'Bebas Neue', sans-serif; font-size: 20px;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }

  .ticker-wrap { overflow: hidden; white-space: nowrap; }
  .ticker {
    display: inline-block; animation: ticker 20s linear infinite;
    font-size: 12px; font-weight: 600; letter-spacing: 0.08em;
    color: rgba(255,255,255,0.5); text-transform: uppercase;
  }
  @keyframes ticker {
    from { transform: translateX(0); } to { transform: translateX(-50%); }
  }

  .hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(44px, 10vw, 96px);
    color: white; line-height: 0.95; letter-spacing: 0.01em;
  }
  .hero-title span { color: var(--yellow); }

  .hero-cta-group {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .hero-stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-top: 24px;
    width: 100%;
  }

  .section-label {
    font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--blue-light);
    margin-bottom: 10px; display: block;
  }
  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(30px, 5vw, 48px); color: var(--navy); line-height: 1.05;
  }
  .section-title-white {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(30px, 5vw, 48px); color: white; line-height: 1.05;
  }

  .input-form {
    width: 100%; padding: 12px 16px; border: 1.5px solid var(--gray-light);
    border-radius: 10px; font-family: 'IBM Plex Sans', sans-serif;
    font-size: 15px; color: var(--text); outline: none;
    transition: border-color 0.18s; background: white;
  }
  .input-form:focus { border-color: var(--blue-light); }
  select.input-form { appearance: none; }

  .floating-wa {
    position: fixed; bottom: 28px; right: 28px; z-index: 999;
    width: 54px; height: 54px; border-radius: 50%; background: #25D366;
    border: none; cursor: pointer; display: flex; align-items: center;
    justify-content: center;
    box-shadow: 0 4px 20px rgba(37,211,102,0.45);
    transition: transform 0.2s;
  }
  .floating-wa:hover { transform: scale(1.1); }

  /* MOBILE BOTTOM BAR */
  .mobile-bottom-bar {
    display: none;
    position: fixed; bottom: 0; left: 0; right: 0; z-index: 200;
    background: white; border-top: 1px solid #E8ECF4;
    padding: 10px 16px; gap: 10px;
  }

  /* MOBILE DRAWER */
  .drawer-backdrop {
    position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 300;
    animation: fadeIn 0.2s ease;
  }
  .drawer-panel {
    position: fixed; top: 0; right: 0; bottom: 0; width: 80vw; max-width: 300px;
    background: white; z-index: 301; overflow-y: auto;
    animation: slideIn 0.25s cubic-bezier(0.34,1.1,0.64,1);
    display: flex; flex-direction: column;
  }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }

  /* POPUP OVERLAY */
  .popup-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.55);
    z-index: 500; display: flex; align-items: center; justify-content: center;
    padding: 20px;
    animation: fadeIn 0.18s ease;
  }
  .popup-box {
    background: white; border-radius: 20px; padding: 32px 28px;
    width: 100%; max-width: 420px;
    box-shadow: 0 24px 60px rgba(0,0,0,0.25);
    animation: popIn 0.22s cubic-bezier(0.34,1.3,0.64,1);
    max-height: 85vh; overflow-y: auto;
  }
  @keyframes popIn {
    from { opacity: 0; transform: scale(0.88) translateY(12px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  .popup-contact-btn {
    display: flex; align-items: center; gap: 14px;
    width: 100%; padding: 16px 18px; border-radius: 14px;
    border: 1.5px solid #E8ECF4; background: white;
    cursor: pointer; text-decoration: none;
    transition: border-color 0.18s, background 0.18s, transform 0.15s;
    font-family: 'IBM Plex Sans', sans-serif;
  }
  .popup-contact-btn:hover { border-color: #1565C0; background: #F0F6FF; transform: translateY(-2px); }
  .popup-contact-btn:active { transform: scale(0.98); }

  @media (max-width: 960px) {
    .grid-layanan { grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .grid-galeri { grid-template-columns: repeat(2, 1fr); gap: 16px; }
    .grid-testimoni { grid-template-columns: 1fr; }
    .grid-keunggulan { grid-template-columns: repeat(2, 1fr); }
    .grid-footer { grid-template-columns: 1fr; gap: 24px; }
  }
  @media (max-width: 600px) {
    .grid-layanan { grid-template-columns: 1fr; gap: 14px; }
    .grid-galeri { grid-template-columns: 1fr; gap: 14px; }
    .grid-keunggulan { grid-template-columns: 1fr 1fr; gap: 12px; }
    .hide-mobile { display: none !important; }
    .show-mobile { display: flex !important; }
    .mobile-bottom-bar { display: flex !important; }
    .floating-wa { display: none !important; }
    .section-pad { padding: 44px 16px !important; }
    .hero-pad { padding: 28px 16px 52px !important; gap: 26px !important; }
    .hero-content {
      text-align: center !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
    }
    .card-ulasan-google {
      padding: 22px 18px !important;
      text-align: center !important;
    }
    .card-ulasan-google a,
    .card-ulasan-google button {
      width: 100% !important;
    }
    .qr-ulasan-box {
      display: none !important;
    }
    .hero-content .badge-darurat {
      margin-bottom: 14px !important;
      font-size: 10px !important;
      padding: 4px 11px !important;
    }
    .hero-title {
      font-size: 46px !important;
      line-height: 0.98 !important;
    }
    .hero-content p {
      font-size: 13.5px !important;
      line-height: 1.6 !important;
      margin: 12px 0 18px !important;
    }
    .hero-cta-group {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 8px !important;
      width: 100% !important;
    }
    .hero-cta-group a,
    .hero-cta-group button {
      width: 100% !important;
    }
    .hero-cta-group button {
      padding: 12px 10px !important;
      font-size: 13px !important;
    }
    .hero-stats-grid {
      margin-top: 20px !important;
      padding-top: 16px !important;
      border-top: 1px solid rgba(255,255,255,0.08) !important;
      gap: 8px !important;
    }
    .hero-stats-grid .number-big {
      font-size: 32px !important;
    }
    .footer-pad { padding: 28px 16px 115px !important; }
    .footer-copy { padding-right: 0 !important; }
  }
  @media (min-width: 601px) {
    .show-mobile { display: none !important; }
  }
`;

const layanan = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 12h10v4a5 5 0 0 1-10 0v-4Z" />
        <path d="M9 12V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v7" />
        <path d="M5 12h14" />
        <path d="M9 21h6" />
      </svg>
    ),
    title: "Sedot WC / Septic Tank",
    desc: "Pengosongan tangki septik rumah tinggal, kos-kosan, dan perumahan. Proses cepat & tuntas.",
    harga: "Mulai Rp 300.000",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
      </svg>
    ),
    title: "Sedot WC Industri",
    desc: "Kapasitas besar untuk pabrik, hotel, restoran, dan gedung perkantoran. Armada truk khusus.",
    harga: "Hubungi Kami",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
      </svg>
    ),
    title: "Bongkar Pasang WC",
    desc: "Renovasi toilet, penggantian kloset, perbaikan saluran tersumbat, dan instalasi baru.",
    harga: "Mulai Rp 150.000",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
    title: "Sedot Limbah Cair",
    desc: "Penanganan limbah cair domestik dan komersial dengan prosedur ramah lingkungan.",
    harga: "Mulai Rp 400.000",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
    title: "Inspeksi Pipa CCTV",
    desc: "Kamera endoskop untuk mendeteksi kerusakan pipa bawah tanah tanpa perlu bongkar lantai.",
    harga: "Mulai Rp 500.000",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Darurat 24 Jam",
    desc: "Tim siaga setiap hari termasuk hari libur dan malam hari. Respons kurang dari 60 menit.",
    harga: "Tarif Normal",
  },
];

// Simpan foto asli armada di public/assets/armada-1.jpg, armada-2.jpg, armada-3.jpg
const dokumentasiArmada = [
  {
    img: "/assets/armada-1.jpeg",
    fallbackIcon: <Icons.Truck />,
    badge: "Armada Tangki Vakum",
    title: "Truk Tangki Kapasitas Besar & Terawat",
    desc: "Dilengkapi mesin vakum bertekanan tinggi untuk penyedotan tuntas dalam waktu singkat.",
  },
  {
    img: "/assets/armada-2.jpg",
    fallbackIcon: <Icons.Hose />,
    badge: "Selang Panjang 100M+",
    title: "Menjangkau Rumah di Gang Sempit",
    desc: "Selang fleksibel ekstra panjang mampu menjangkau lokasi yang tidak bisa dilalui mobil.",
  },
  {
    img: "/assets/armada-3.jpg",
    fallbackIcon: <Icons.Technician />,
    badge: "Teknisi Berpengalaman",
    title: "Pengerjaan Bersih, Rapi & Tanpa Bau",
    desc: "Tim profesional menjaga kebersihan area kamar mandi dan halaman rumah Anda hingga selesai.",
  },
];

const testimoni = [
  {
    nama: "Lina Mulyanti",
    lokasi: "Bekasi Utara",
    bintang: 5,
    teks: "Pelayanan sangat cepat, baru order jam 9 pagi langsung ditangani. Teknisi profesional dan bersih.",
  },
  {
    nama: "Wulandari",
    lokasi: "Depok Tengah",
    bintang: 5,
    teks: "Sudah 3 kali pakai jasa ini untuk kos-kosan saya. Harga transparan, tidak ada biaya tersembunyi.",
  },
  {
    nama: "Hendra S",
    lokasi: "Tangerang Selatan",
    bintang: 5,
    teks: "Septic tank penuh mendadak sebelum acara keluarga. Tim datang dalam 45 menit. Luar biasa!",
  },
];

const kelompokWilayah = [
  {
    id: "jakarta",
    tab: "Jakarta (42)",
    kota: "Sedot WC DKI Jakarta (42 Kecamatan)",
    subjudul: "Melayani seluruh wilayah Jakarta Timur, Selatan, Pusat, Barat & Utara",
    grup: [
      {
        label: "Jakarta Timur",
        kecamatan: ["Cakung", "Cipayung", "Ciracas", "Duren Sawit", "Jatinegara", "Kramat Jati", "Makasar", "Matraman", "Pasar Rebo", "Pulo Gadung"],
      },
      {
        label: "Jakarta Selatan",
        kecamatan: ["Cilandak", "Jagakarsa", "Kebayoran Baru", "Kebayoran Lama", "Mampang Prapatan", "Pancoran", "Pasar Minggu", "Pesanggrahan", "Setiabudi", "Tebet"],
      },
      {
        label: "Jakarta Pusat",
        kecamatan: ["Cempaka Putih", "Gambir", "Johar Baru", "Kemayoran", "Menteng", "Sawah Besar", "Senen", "Tanah Abang"],
      },
      {
        label: "Jakarta Barat",
        kecamatan: ["Cengkareng", "Grogol Petamburan", "Kalideres", "Kebon Jeruk", "Kembangan", "Palmerah", "Taman Sari", "Tambora"],
      },
      {
        label: "Jakarta Utara",
        kecamatan: ["Cilincing", "Kelapa Gading", "Koja", "Pademangan", "Penjaringan", "Tanjung Priok"],
      },
    ],
  },
  {
    id: "bekasi",
    tab: "Bekasi (35)",
    kota: "Sedot WC Kota & Kabupaten Bekasi (35 Kecamatan)",
    subjudul: "Melayani seluruh 12 kecamatan Kota Bekasi dan 23 kecamatan Kabupaten Bekasi",
    grup: [
      {
        label: "Kota Bekasi",
        kecamatan: ["Bantargebang", "Bekasi Barat", "Bekasi Selatan", "Bekasi Timur", "Bekasi Utara", "Jatiasih", "Jatisampurna", "Medan Satria", "Mustikajaya", "Pondok Gede", "Pondok Melati", "Rawalumbu"],
      },
      {
        label: "Kabupaten Bekasi",
        kecamatan: ["Babelan", "Bojongmangu", "Cabangbungin", "Cibarusah", "Cibitung", "Cikarang Barat", "Cikarang Pusat", "Cikarang Selatan", "Cikarang Timur", "Cikarang Utara", "Karangbahagia", "Kedungwaringin", "Muaragembong", "Pebayuran", "Serang Baru", "Setu", "Sukakarya", "Sukatani", "Sukawangi", "Tambelang", "Tambun Selatan", "Tambun Utara", "Tarumajaya"],
      },
    ],
  },
  {
    id: "depok",
    tab: "Depok (11)",
    kota: "Sedot WC Depok & Cibubur (11 Kecamatan)",
    subjudul: "Armada terdekat siap meluncur ke seluruh kecamatan Kota Depok & perbatasan Cibubur",
    grup: [
      {
        label: "Kota Depok & Sekitarnya",
        kecamatan: ["Beji", "Bojongsari", "Cilodong", "Cimanggis", "Cinere", "Cipayung", "Limo", "Pancoran Mas", "Sawangan", "Sukmajaya", "Tapos", "Cibubur"],
      },
    ],
  },
  {
    id: "tangerang",
    tab: "Tangerang (49)",
    kota: "Sedot WC Tangerang & Tangsel (49 Kecamatan)",
    subjudul: "Melayani seluruh 13 kecamatan Kota Tangerang, 7 Tangsel & 29 Kabupaten Tangerang",
    grup: [
      {
        label: "Kota Tangerang",
        kecamatan: ["Batuceper", "Benda", "Cibodas", "Ciledug", "Cipondoh", "Jatiuwung", "Karang Tengah", "Karawaci", "Larangan", "Neglasari", "Periuk", "Pinang", "Tangerang"],
      },
      {
        label: "Tangerang Selatan",
        kecamatan: ["Ciputat", "Ciputat Timur", "Pamulang", "Pondok Aren", "Serpong", "Serpong Utara", "Setu"],
      },
      {
        label: "Kabupaten Tangerang",
        kecamatan: ["Balaraja", "Cikupa", "Cisauk", "Cisoka", "Curug", "Gunung Kaler", "Jambe", "Jayanti", "Kelapa Dua", "Kemiri", "Kosambi", "Kresek", "Kronjo", "Legok", "Mauk", "Mekar Baru", "Pagedangan", "Pakuhaji", "Panongan", "Pasar Kemis", "Rajeg", "Sepatan", "Sepatan Timur", "Sindang Jaya", "Solear", "Sukadiri", "Sukamulya", "Teluknaga", "Tigaraksa"],
      },
    ],
  },
  {
    id: "bogor",
    tab: "Bogor (46)",
    kota: "Sedot WC Kota & Kabupaten Bogor (46 Kecamatan)",
    subjudul: "Melayani seluruh 6 kecamatan Kota Bogor dan 40 kecamatan Kabupaten Bogor",
    grup: [
      {
        label: "Kota Bogor",
        kecamatan: ["Bogor Barat", "Bogor Selatan", "Bogor Tengah", "Bogor Timur", "Bogor Utara", "Tanah Sareal"],
      },
      {
        label: "Kabupaten Bogor",
        kecamatan: ["Babakan Madang", "Bojonggede", "Caringin", "Cariu", "Ciampea", "Ciawi", "Cibinong", "Cibungbulang", "Cigombong", "Cigudeg", "Cijeruk", "Cileungsi", "Ciomas", "Cisarua", "Ciseeng", "Citeureup", "Dramaga", "Gunung Putri", "Gunung Sindur", "Jasinga", "Jonggol", "Kemang", "Klapanunggal", "Leuwiliang", "Leuwisadeng", "Megamendung", "Nanggung", "Pamijahan", "Parung", "Parung Panjang", "Ranca Bungur", "Rumpin", "Sukajaya", "Sukamakmur", "Sukaraja", "Tajurhalang", "Tamansari", "Tanjungsari", "Tenjo", "Tenjolaya"],
      },
    ],
  },
];

const opsiFormWilayah = [
  "Jakarta Timur",
  "Jakarta Selatan",
  "Jakarta Pusat",
  "Jakarta Barat",
  "Jakarta Utara",
  "Kota Bekasi",
  "Kabupaten Bekasi",
  "Kota Depok & Cibubur",
  "Kota Tangerang",
  "Tangerang Selatan",
  "Kabupaten Tangerang",
  "Kota Bogor",
  "Kabupaten Bogor",
];

const daftarFaq = [
  {
    tanya: "Berapa harga jasa sedot WC di area Jabodetabek?",
    jawab:
      "Tarif jasa sedot WC / pengurasan septic tank penuh mulai dari Rp 300.000. Harga final selalu kami informasikan secara transparan sebelum selang diturunkan dan pengerjaan dimulai, tanpa biaya tersembunyi.",
  },
  {
    tanya: "Berapa lama armada sedot WC terdekat sampai ke lokasi?",
    jawab:
      "Dengan jaringan armada yang tersebar di Jakarta, Bogor, Depok, Tangerang, dan Bekasi, tim kami rata-rata tiba di lokasi sekitar 30 hingga 60 menit setelah pemesanan dikonfirmasi.",
  },
  {
    tanya: "Rumah saya di dalam gang sempit yang tidak masuk mobil, apakah bisa?",
    jawab:
      "Bisa. Setiap truk tangki kami dilengkapi selang vakum fleksibel ekstra panjang lebih dari 100 meter sehingga tetap mampu menyedot septic tank di dalam gang sempit tanpa membongkar lantai.",
  },
  {
    tanya: "Apakah layanan buka 24 jam termasuk hari Minggu dan tanggal merah?",
    jawab:
      "Ya, Sedot WC Sinar Jaya siaga 24 jam nonstop setiap hari di seluruh Jabodetabek termasuk malam hari, akhir pekan, maupun hari libur nasional dengan tarif normal.",
  },
  {
    tanya: "Apakah ada garansi setelah pengerjaan selesai?",
    jawab:
      "Ada. Semua pengerjaan sedot WC maupun pelancaran saluran mampet bergaransi tuntas dan bersih. Jika masih ada kendala pada saluran yang sama, tim kami siap datang kembali.",
  },
];

const tickerText =
  "✦ Jasa Sedot WC Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi)  ✦ Respons Cepat 24 Jam  ✦ Harga Transparan  ✦ Bergaransi  ✦ Selang Panjang 100M+  ✦ Jasa Sedot WC Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi)  ✦ Respons Cepat 24 Jam  ✦ Harga Transparan  ✦ Bergaransi  ✦ Selang Panjang 100M+  ";

function BrandLogo({ size = 48 }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 12,
          background: "#FFC107",
          color: "#0A1628",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: Math.round(size * 0.45),
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        SJ
      </div>
    );
  }

  return (
    <img
      src="/assets/logo.png"
      alt="Sedot WC Sinar Jaya"
      onError={() => setImgError(true)}
      style={{ width: size, height: size, objectFit: "contain", flexShrink: 0 }}
    />
  );
}

function GaleriCard({ item }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="card-galeri">
      {!imgError ? (
        <img
          src={item.img}
          alt={item.title}
          onError={() => setImgError(true)}
          style={{
            width: "100%",
            height: 190,
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: 190,
            background: "linear-gradient(135deg, #0A1628 0%, #1565C0 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,193,7,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {item.fallbackIcon}
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              background: "rgba(255,193,7,0.16)",
              color: "#FFC107",
              padding: "4px 10px",
              borderRadius: 100,
            }}
          >
            {item.badge}
          </span>
        </div>
      )}
      <div style={{ padding: "18px 20px" }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#1565C0",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            marginBottom: 4,
          }}
        >
          {item.badge}
        </div>
        <h3
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: "#0A1628",
            marginBottom: 6,
          }}
        >
          {item.title}
        </h3>
        <p style={{ fontSize: 13, color: "#5C6880", lineHeight: 1.6 }}>
          {item.desc}
        </p>
      </div>
    </div>
  );
}

function PopupPesan({ layananDipilih, onClose }) {
  const pesan = `Halo Sedot WC Sinar Jaya, saya ingin memesan layanan *${layananDipilih}*. Mohon informasinya.`;
  const waUrl = `https://wa.me/628129393996?text=${encodeURIComponent(pesan)}`;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 24,
                color: "#0A1628",
                lineHeight: 1,
              }}
            >
              PESAN LAYANAN
            </div>
            <div style={{ fontSize: 13, color: "#5C6880", marginTop: 4 }}>
              Pilih cara menghubungi kami
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 20,
              cursor: "pointer",
              color: "#aaa",
              lineHeight: 1,
              padding: 4,
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            background: "#F0F6FF",
            border: "1px solid #C7DCFF",
            borderRadius: 10,
            padding: "10px 14px",
            marginBottom: 20,
            marginTop: 12,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#1565C0",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 2,
            }}
          >
            Layanan / Area dipilih
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#0A1628" }}>
            {layananDipilih}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackKonversi(`Popup_WA_${layananDipilih}`)}
            className="popup-contact-btn"
            style={{ borderColor: "#C8F2D8" }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "#E8FAF0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icons.WhatsApp size={24} color="#25D366" />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0A1628" }}>
                Chat WhatsApp
              </div>
              <div style={{ fontSize: 12, color: "#5C6880", marginTop: 1 }}>
                Respon cepat, buka 24 jam
              </div>
            </div>
            <div style={{ marginLeft: "auto", fontSize: 18, color: "#aaa" }}>
              →
            </div>
          </a>

          <a
            href="tel:08129393996"
            onClick={() => trackKonversi(`Popup_Telp_${layananDipilih}`)}
            className="popup-contact-btn"
            style={{ borderColor: "#C7DCFF" }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "#E3EEFA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icons.Phone size={22} color="#1565C0" />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0A1628" }}>
                Telepon Langsung
              </div>
              <div style={{ fontSize: 12, color: "#5C6880", marginTop: 1 }}>
                0812-9393-996
              </div>
            </div>
            <div style={{ marginLeft: "auto", fontSize: 18, color: "#aaa" }}>
              →
            </div>
          </a>
        </div>

        <p
          style={{
            fontSize: 11,
            color: "#bbb",
            textAlign: "center",
            marginTop: 16,
          }}
        >
          Tekan di luar kotak ini untuk menutup
        </p>
      </div>
    </div>
  );
}

function PopupPrivasi({ onClose }) {
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 24,
              color: "#0A1628",
            }}
          >
            KEBIJAKAN PRIVASI
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 20,
              cursor: "pointer",
              color: "#aaa",
            }}
          >
            ✕
          </button>
        </div>
        <div
          style={{
            fontSize: 13,
            color: "#374151",
            lineHeight: 1.7,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <p>
            <strong>Sedot WC Sinar Jaya</strong> menghormati privasi setiap
            pelanggan yang menghubungi kami melalui situs web ini.
          </p>
          <p>
            <strong>1. Data yang Dikumpulkan:</strong> Informasi seperti nama,
            nomor WhatsApp, dan alamat lokasi yang Anda masukkan pada formulir
            hanya digunakan untuk keperluan konfirmasi jadwal, estimasi biaya,
            dan pengerjaan layanan di lokasi Anda.
          </p>
          <p>
            <strong>2. Keamanan &amp; Kerahasiaan:</strong> Kami tidak pernah
            menjual, menyewakan, atau membagikan data kontak pelanggan kepada
            pihak ketiga mana pun di luar tim operasional lapangan kami.
          </p>
          <p>
            <strong>3. Kontak Resmi:</strong> Untuk pertanyaan terkait layanan
            atau penghapusan riwayat pesanan, hubungi kami melalui WhatsApp/Telp{" "}
            <strong>0812-9393-996</strong>.
          </p>
        </div>
        <button
          className="btn-kuning"
          onClick={onClose}
          style={{
            width: "100%",
            padding: "11px",
            borderRadius: 10,
            fontSize: 14,
            marginTop: 18,
          }}
        >
          Mengerti &amp; Tutup
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [formNama, setFormNama] = useState("");
  const [formTelp, setFormTelp] = useState("");
  const [formLayanan, setFormLayanan] = useState("Sedot WC / Septic Tank");
  const [formWilayah, setFormWilayah] = useState("Jakarta Timur");
  const [formKet, setFormKet] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [popupLayanan, setPopupLayanan] = useState(null);
  const [privasiOpen, setPrivasiOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeKota, setActiveKota] = useState("jakarta");

  const handleSubmit = () => {
    if (!formNama || !formTelp) {
      alert("Mohon isi Nama Lengkap dan No. WhatsApp terlebih dahulu.");
      return;
    }

    trackKonversi("Form_Submit_WA");

    const pesanForm = `Halo *Sedot WC Sinar Jaya*, saya ingin memesan layanan:
- *Nama:* ${formNama}
- *No. WA:* ${formTelp}
- *Layanan:* ${formLayanan}
- *Wilayah:* ${formWilayah}${formKet ? `\n- *Keterangan:* ${formKet}` : ""}

Mohon info estimasi dan jadwal kedatangannya. Terima kasih.`;

    const waUrl = `https://wa.me/628129393996?text=${encodeURIComponent(pesanForm)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div
      style={{
        fontFamily: "'IBM Plex Sans', sans-serif",
        background: "#F4F6FA",
        minHeight: "100vh",
      }}
    >
      <style>{globalStyles}</style>

      {/* POPUP PESAN & POPUP PRIVASI */}
      {popupLayanan && (
        <PopupPesan
          layananDipilih={popupLayanan}
          onClose={() => setPopupLayanan(null)}
        />
      )}
      {privasiOpen && <PopupPrivasi onClose={() => setPrivasiOpen(false)} />}

      {/* MOBILE DRAWER */}
      {drawerOpen && (
        <>
          <div
            className="drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="drawer-panel">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 20px",
                borderBottom: "1px solid #E8ECF4",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <BrandLogo size={38} />
                <span
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 18,
                    color: "#0A1628",
                  }}
                >
                  SINAR JAYA
                </span>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 24,
                  cursor: "pointer",
                  color: "#0A1628",
                  lineHeight: 1,
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ padding: "8px 0", flex: 1 }}>
              {[
                ["Layanan", "#layanan"],
                ["Armada", "#armada"],
                ["Wilayah Jabodetabek", "#wilayah"],
                ["FAQ", "#faq"],
                ["Testimoni", "#testimoni"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setDrawerOpen(false)}
                  style={{
                    display: "block",
                    padding: "14px 20px",
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#0A1628",
                    textDecoration: "none",
                    borderBottom: "1px solid #F4F6FA",
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
            <div
              style={{
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                borderTop: "1px solid #E8ECF4",
              }}
            >
              <a
                href="tel:08129393996"
                onClick={() => trackKonversi("Drawer_Telp")}
                style={{ textDecoration: "none" }}
              >
                <button
                  style={{
                    width: "100%",
                    padding: "13px",
                    borderRadius: 10,
                    background: "#0A1628",
                    color: "white",
                    border: "none",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <Icons.Phone size={16} color="white" />
                  Telepon 0812-9393-996
                </button>
              </a>
              <a
                href="https://wa.me/628129393996"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackKonversi("Drawer_WA")}
                style={{ textDecoration: "none" }}
              >
                <button
                  style={{
                    width: "100%",
                    padding: "13px",
                    borderRadius: 10,
                    background: "#25D366",
                    color: "white",
                    border: "none",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <Icons.WhatsApp size={18} color="white" />
                  Chat WhatsApp
                </button>
              </a>
            </div>
          </div>
        </>
      )}

      {/* TICKER */}
      <div style={{ background: "#0A1628", padding: "7px 0" }}>
        <div className="ticker-wrap">
          <span className="ticker">{tickerText}</span>
        </div>
      </div>

      {/* NAVBAR */}
      <nav
        style={{
          background: "#0A1628",
          position: "sticky",
          top: 0,
          zIndex: 100,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 20px",
            height: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BrandLogo size={52} />
            <div>
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 20,
                  color: "white",
                  lineHeight: 1,
                }}
              >
                SINAR JAYA
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: "rgba(255,255,255,0.4)",
                  letterSpacing: "0.1em",
                  fontWeight: 600,
                }}
              >
                JASA SEDOT WC JABODETABEK
              </div>
            </div>
          </div>
          <div
            className="hide-mobile"
            style={{ display: "flex", alignItems: "center", gap: 24 }}
          >
            {[
              ["Layanan", "#layanan"],
              ["Armada", "#armada"],
              ["Wilayah Jabodetabek", "#wilayah"],
              ["FAQ", "#faq"],
              ["Testimoni", "#testimoni"],
            ].map(([l, h]) => (
              <a key={l} href={h} className="nav-link">
                {l}
              </a>
            ))}
          </div>
          <div
            className="hide-mobile"
            style={{ display: "flex", gap: 10, alignItems: "center" }}
          >
            <a
              href="tel:08129393996"
              onClick={() => trackKonversi("Navbar_Telp")}
              style={{ textDecoration: "none" }}
            >
              <button
                className="btn-outline"
                style={{ padding: "8px 14px", borderRadius: 9, fontSize: 13 }}
              >
                <Icons.Phone size={14} />
                0812-9393-996
              </button>
            </a>
            <a
              href="https://wa.me/628129393996"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackKonversi("Navbar_WA")}
              style={{ textDecoration: "none" }}
            >
              <button
                className="btn-kuning"
                style={{ padding: "8px 18px", borderRadius: 9, fontSize: 13 }}
              >
                Pesan Sekarang
              </button>
            </a>
          </div>
          <button
            className="show-mobile"
            onClick={() => setDrawerOpen(true)}
            style={{
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
              padding: 4,
              fontSize: 22,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="beranda"
        style={{
          background: "#0A1628",
          position: "relative",
          overflow: "hidden",
        }}
        className="stripe-bg"
      >
        <div
          className="hero-pad"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "28px 20px 64px",
            display: "flex",
            gap: 36,
            alignItems: "flex-start",
            flexWrap: "wrap",
          }}
        >
          <div className="hero-content" style={{ flex: "1 1 380px", minWidth: 260 }}>
            <div className="badge-darurat" style={{ marginBottom: 20 }}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#FFC107",
                  flexShrink: 0,
                }}
              />
              Armada Terdekat Jabodetabek • Siaga 24 Jam
            </div>
            <h1 className="hero-title">
              JASA <span>SEDOT WC</span>
              <br />
              JABODETABEK
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.65)",
                fontSize: 15,
                lineHeight: 1.7,
                margin: "18px 0 28px",
                maxWidth: 440,
              }}
            >
              Layanan sedot WC terdekat, kuras septic tank penuh, dan pelancaran
              saluran mampet seluruh kecamatan di Jakarta, Bogor, Depok,
              Tangerang, dan Bekasi. Siap meluncur 24 jam tanpa bongkar, harga
              transparan &amp; bergaransi.
            </p>
            <div className="hero-cta-group">
              <button
                className="btn-kuning"
                onClick={() => setPopupLayanan("Sedot WC Jabodetabek / Terdekat")}
                style={{ padding: "13px 22px", borderRadius: 11, fontSize: 14 }}
              >
                <Icons.Phone size={16} color="#0A1628" />
                Pesan Sekarang
              </button>
              <a href="#wilayah" style={{ textDecoration: "none" }}>
                <button
                  className="btn-outline"
                  style={{
                    padding: "13px 20px",
                    borderRadius: 11,
                    fontSize: 14,
                  }}
                >
                  Cek Area Layanan
                </button>
              </a>
            </div>
            <div className="hero-stats-grid">
              {[
                ["10+", "Tahun Pengalaman"],
                ["5.000+", "Pelanggan Puas"],
                ["< 60 Mnt", "Armada Tiba"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="number-big">{num}</div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.45)",
                      fontWeight: 500,
                      marginTop: 2,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FORM */}
          <div
            style={{
              flex: 1,
              width: "100%",
              maxWidth: 500,
              background: "white",
              borderRadius: 18,
              padding: "24px 22px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            {submitted ? (
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                  <Icons.CheckCircle size={48} color="#25D366" />
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 26,
                    color: "#0A1628",
                    marginBottom: 8,
                  }}
                >
                  PESANAN DITERIMA!
                </div>
                <p
                  style={{
                    color: "#5C6880",
                    fontSize: 14,
                    lineHeight: 1.6,
                    marginBottom: 18,
                  }}
                >
                  Pesan WhatsApp sudah disiapkan. Tim kami akan merespons dalam
                  5–10 menit.
                </p>
                <button
                  className="btn-kuning"
                  onClick={() => setSubmitted(false)}
                  style={{
                    padding: "10px 22px",
                    borderRadius: 10,
                    fontSize: 14,
                    width: "100%",
                  }}
                >
                  Pesan Lagi
                </button>
              </div>
            ) : (
              <>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 22,
                    color: "#0A1628",
                    marginBottom: 3,
                  }}
                >
                  PESAN CEPAT SEKARANG
                </div>
                <p style={{ fontSize: 12, color: "#5C6880", marginBottom: 16 }}>
                  Isi form ini, langsung terhubung ke WhatsApp armada kami
                </p>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 11 }}
                >
                  <div>
                    <label
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#0A1628",
                        display: "block",
                        marginBottom: 4,
                      }}
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      className="input-form"
                      placeholder="Contoh: Budi Santoso"
                      value={formNama}
                      onChange={(e) => setFormNama(e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#0A1628",
                        display: "block",
                        marginBottom: 4,
                      }}
                    >
                      No. WhatsApp *
                    </label>
                    <input
                      className="input-form"
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      value={formTelp}
                      onChange={(e) => setFormTelp(e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#0A1628",
                        display: "block",
                        marginBottom: 4,
                      }}
                    >
                      Jenis Layanan
                    </label>
                    <select
                      className="input-form"
                      value={formLayanan}
                      onChange={(e) => setFormLayanan(e.target.value)}
                    >
                      {layanan.map((l) => (
                        <option key={l.title}>{l.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#0A1628",
                        display: "block",
                        marginBottom: 4,
                      }}
                    >
                      Wilayah / Kota
                    </label>
                    <select
                      className="input-form"
                      value={formWilayah}
                      onChange={(e) => setFormWilayah(e.target.value)}
                    >
                      {opsiFormWilayah.map((w) => (
                        <option key={w}>{w}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#0A1628",
                        display: "block",
                        marginBottom: 4,
                      }}
                    >
                      Keterangan / Kecamatan (opsional)
                    </label>
                    <textarea
                      className="input-form"
                      rows={2}
                      placeholder="Contoh: Kec. Duren Sawit, septic tank penuh / gang masuk 30m..."
                      value={formKet}
                      onChange={(e) => setFormKet(e.target.value)}
                      style={{ resize: "none" }}
                    />
                  </div>
                  <button
                    className="btn-kuning"
                    onClick={handleSubmit}
                    style={{
                      padding: "13px",
                      borderRadius: 11,
                      fontSize: 15,
                      marginTop: 2,
                    }}
                  >
                    <Icons.Send size={16} color="#0A1628" />
                    Kirim Pesan ke WhatsApp
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: -2,
            left: 0,
            right: 0,
            height: 44,
            background: "#F4F6FA",
            clipPath: "polygon(0 100%, 100% 100%, 100% 0)",
          }}
        />
      </section>

      {/* KEUNGGULAN */}
      <section
        className="section-pad"
        style={{ background: "#F4F6FA", padding: "56px 20px" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="grid-keunggulan">
            {[
              {
                icon: <Icons.Bolt />,
                title: "Respons < 60 Menit",
                desc: "Armada terdekat di Jabodetabek siap tiba di lokasi Anda dalam waktu kurang dari 1 jam",
              },
              {
                icon: <Icons.Wallet />,
                title: "Harga Transparan",
                desc: "Tidak ada biaya tersembunyi. Harga final disepakati sebelum pengerjaan",
              },
              {
                icon: <Icons.ShieldCheck />,
                title: "Bergaransi",
                desc: "Pekerjaan kami bergaransi. Tidak beres, kami kembali tanpa biaya tambahan",
              },
              {
                icon: <Icons.Leaf />,
                title: "Ramah Lingkungan",
                desc: "Pembuangan limbah sesuai standar regulasi lingkungan hidup resmi",
              },
            ].map((k) => (
              <div
                key={k.title}
                style={{
                  background: "white",
                  borderRadius: 14,
                  padding: "20px 18px",
                  border: "1.5px solid #E8ECF4",
                }}
              >
                <div className="icon-box" style={{ width: 44, height: 44, marginBottom: 12 }}>
                  {k.icon}
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 14,
                    color: "#0A1628",
                    marginBottom: 5,
                  }}
                >
                  {k.title}
                </div>
                <div
                  style={{ fontSize: 13, color: "#5C6880", lineHeight: 1.6 }}
                >
                  {k.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section
        id="layanan"
        className="section-pad"
        style={{ background: "white", padding: "64px 20px" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="section-label">Yang Kami Kerjakan</span>
          <h2 className="section-title" style={{ marginBottom: 8 }}>
            LAYANAN LENGKAP
          </h2>
          <p
            style={{
              color: "#5C6880",
              fontSize: 14,
              marginBottom: 36,
              maxWidth: 520,
            }}
          >
            Dari sedot WC rumahan hingga penanganan limbah industri di seluruh
            Jakarta, Bogor, Depok, Tangerang, dan Bekasi.
          </p>
          <div className="grid-layanan">
            {layanan.map((l) => (
              <div key={l.title} className="card-layanan">
                <div className="icon-box">{l.icon}</div>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: 15,
                    color: "#0A1628",
                    marginBottom: 7,
                  }}
                >
                  {l.title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "#5C6880",
                    lineHeight: 1.65,
                    marginBottom: 14,
                  }}
                >
                  {l.desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 8,
                  }}
                >
                  <span
                    style={{ fontSize: 13, fontWeight: 700, color: "#1565C0" }}
                  >
                    {l.harga}
                  </span>
                  <button
                    className="btn-kuning"
                    onClick={() => setPopupLayanan(l.title)}
                    style={{
                      padding: "7px 14px",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  >
                    Pesan →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARMADA & DOKUMENTASI */}
      <section
        id="armada"
        className="section-pad"
        style={{ background: "#F4F6FA", padding: "64px 20px" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="section-label">Kesiapan Operasional</span>
          <h2 className="section-title" style={{ marginBottom: 8 }}>
            ARMADA &amp; STANDAR KERJA
          </h2>
          <p
            style={{
              color: "#5C6880",
              fontSize: 14,
              marginBottom: 32,
              maxWidth: 540,
            }}
          >
            Didukung armada truk tangki vakum modern dan peralatan lengkap untuk
            memastikan pekerjaan bersih tanpa bongkar.
          </p>
          <div className="grid-galeri">
            {dokumentasiArmada.map((item) => (
              <GaleriCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* CARA KERJA */}
      <section
        id="cara-kerja"
        className="section-pad stripe-bg"
        style={{ background: "#0A1628", padding: "64px 20px" }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <span className="section-label" style={{ color: "#FFC107" }}>
            Prosedur Kami
          </span>
          <h2 className="section-title-white" style={{ marginBottom: 36 }}>
            CARA KERJA KAMI
          </h2>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              {
                n: "1",
                t: "Hubungi Kami",
                d: "Telepon, WhatsApp, atau isi form online. Tim CS siap menerima 24 jam.",
              },
              {
                n: "2",
                t: "Survei & Penawaran",
                d: "Teknisi menilai kondisi dan memberikan harga final sebelum pekerjaan dimulai.",
              },
              {
                n: "3",
                t: "Eksekusi Pekerjaan",
                d: "Armada truk tanki datang ke lokasi. Proses sedot dilakukan bersih dan cepat.",
              },
              {
                n: "4",
                t: "Selesai & Bersih",
                d: "Area kerja dibersihkan kembali. Kami pastikan tidak ada bau atau sisa kotoran.",
              },
            ].map((s, i, arr) => (
              <div key={s.n} style={{ display: "flex", gap: 18 }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div className="step-num">{s.n}</div>
                  {i < arr.length - 1 && (
                    <div
                      style={{
                        width: 2,
                        flex: 1,
                        minHeight: 24,
                        background: "rgba(255,193,7,0.2)",
                        margin: "6px 0",
                      }}
                    />
                  )}
                </div>
                <div style={{ paddingBottom: 28 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 15,
                      color: "white",
                      marginBottom: 4,
                      marginTop: 6,
                    }}
                  >
                    {s.t}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: "rgba(255,255,255,0.55)",
                      lineHeight: 1.65,
                    }}
                  >
                    {s.d}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WILAYAH JABODETABEK */}
      <section
        id="wilayah"
        className="section-pad"
        style={{ background: "#F4F6FA", padding: "64px 20px" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="section-label">Area Pelayanan Terdekat</span>
          <h2 className="section-title" style={{ marginBottom: 8 }}>
            JANGKAUAN SELURUH KECAMATAN JABODETABEK
          </h2>
          <p
            style={{
              color: "#5C6880",
              fontSize: 14,
              marginBottom: 24,
              maxWidth: 660,
              lineHeight: 1.6,
            }}
          >
            Pilih kota Anda di bawah ini, lalu klik kecamatan untuk langsung
            memesan armada terdekat:
          </p>

          {/* Tombol Tab Kota */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 20,
            }}
          >
            {kelompokWilayah.map((k) => {
              const aktif = activeKota === k.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setActiveKota(k.id)}
                  style={{
                    padding: "10px 18px",
                    borderRadius: 100,
                    border: aktif ? "1.5px solid #0A1628" : "1.5px solid #DCE3F0",
                    background: aktif ? "#0A1628" : "white",
                    color: aktif ? "#FFC107" : "#0A1628",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    transition: "all 0.18s",
                  }}
                >
                  {k.tab}
                </button>
              );
            })}
          </div>

          {/* Konten Tab (Semua kota tetap dirender di DOM untuk SEO) */}
          {kelompokWilayah.map((k) => (
            <div
              key={k.id}
              className="card-kota"
              style={{
                display: activeKota === k.id ? "block" : "none",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 17,
                  color: "#0A1628",
                  marginBottom: 4,
                }}
              >
                {k.kota}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#5C6880",
                  marginBottom: 18,
                }}
              >
                {k.subjudul}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {k.grup.map((sub) => (
                  <div key={sub.label}>
                    <div
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: "#1565C0",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: 8,
                      }}
                    >
                      {sub.label}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                      {sub.kecamatan.map((kec) => (
                        <button
                          key={kec}
                          type="button"
                          onClick={() =>
                            setPopupLayanan(`Sedot WC Kec. ${kec} (${sub.label})`)
                          }
                          className="chip-wilayah"
                        >
                          <Icons.Pin size={12} color="#1565C0" />
                          <span>{kec}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ (TANYA JAWAB) */}
      <section
        id="faq"
        className="section-pad"
        style={{ background: "white", padding: "64px 20px" }}
      >
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <span className="section-label">Informasi Layanan</span>
          <h2 className="section-title" style={{ marginBottom: 8 }}>
            PERTANYAAN YANG SERING DIAJUKAN
          </h2>
          <p style={{ color: "#5C6880", fontSize: 14, marginBottom: 28 }}>
            Jawaban cepat seputar tarif, estimasi kedatangan armada terdekat, dan
            prosedur pengerjaan Sedot WC Sinar Jaya.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {daftarFaq.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.tanya} className="faq-item">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    style={{
                      width: "100%",
                      padding: "18px 20px",
                      background: "none",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 14,
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "'IBM Plex Sans', sans-serif",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#0A1628",
                        lineHeight: 1.4,
                      }}
                    >
                      {item.tanya}
                    </span>
                    <span
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s",
                        display: "flex",
                      }}
                    >
                      <Icons.ChevronDown size={18} color="#1565C0" />
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: "0 20px 18px",
                        fontSize: 14,
                        color: "#5C6880",
                        lineHeight: 1.7,
                        borderTop: "1px solid #F4F6FA",
                        paddingTop: 12,
                      }}
                    >
                      {item.jawab}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section
        id="testimoni"
        className="section-pad"
        style={{ background: "#F4F6FA", padding: "64px 20px" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="section-label">Ulasan Pelanggan</span>
          <h2 className="section-title" style={{ marginBottom: 32 }}>
            APA KATA MEREKA?
          </h2>
          <div className="grid-testimoni">
            {testimoni.map((t) => (
              <div key={t.nama} className="card-testimoni">
                <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
                  {[...Array(t.bintang)].map((_, i) => (
                    <span key={i} style={{ color: "#FFC107", fontSize: 16 }}>
                      ★
                    </span>
                  ))}
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "#374151",
                    lineHeight: 1.7,
                    marginBottom: 16,
                    fontStyle: "italic",
                  }}
                >
                  "{t.teks}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: "#E3EEFA",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: 15,
                      color: "#1565C0",
                      flexShrink: 0,
                    }}
                  >
                    {t.nama[0]}
                  </div>
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 14,
                        color: "#0A1628",
                      }}
                    >
                      {t.nama}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#9CA3AF",
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        marginTop: 2,
                      }}
                    >
                      <Icons.Pin size={12} color="#9CA3AF" />
                      {t.lokasi}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* KARTU ULAS KAMI DI GOOGLE + QR CODE */}
          <div
            className="card-ulasan-google"
            style={{
              marginTop: 24,
              background: "white",
              borderRadius: 18,
              border: "1.5px solid #E8ECF4",
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "1 1 300px" }}>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 28,
                  color: "#0A1628",
                  lineHeight: 1.05,
                  marginBottom: 8,
                }}
              >
                PUAS DENGAN LAYANAN KAMI? ULAS KAMI DI GOOGLE!
              </h3>
              <p
                style={{
                  fontSize: 13.5,
                  color: "#5C6880",
                  lineHeight: 1.65,
                  marginBottom: 18,
                  maxWidth: 500,
                }}
              >
                Ulasan Anda sangat membantu calon pelanggan lain menemukan jasa
                Sedot WC Sinar Jaya yang terpercaya. Klik tombol di bawah untuk
                memberikan ulasan di Google.
              </p>
              <a
                href="https://g.page/r/CTNDrT3e6L2UEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackKonversi("Klik_Ulasan_Google")}
                style={{ textDecoration: "none", display: "inline-block" }}
              >
                <button
                  className="btn-kuning"
                  style={{
                    padding: "12px 22px",
                    borderRadius: 10,
                    fontSize: 14,
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0A1628"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                  Tulis Ulasan di Google
                </button>
              </a>
            </div>

            {/* Kotak QR Code (Tampil di Desktop/Tablet) */}
            <div
              className="qr-ulasan-box"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                background: "#F4F6FA",
                border: "1.5px solid #E2E8F0",
                borderRadius: 14,
                padding: "14px 16px",
                margin: "0 auto",
              }}
            >
              <img
                src="/assets/qr-ulasan.png"
                alt="QR Code Ulasan Google Sedot WC Sinar Jaya"
                width={140}
                height={140}
                style={{
                  borderRadius: 8,
                  background: "white",
                  padding: 8,
                  display: "block",
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#0A1628",
                  marginTop: 8,
                  letterSpacing: "0.04em",
                }}
              >
                SCAN UNTUK ULAS KAMI
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section
        className="section-pad"
        style={{
          background: "#FFC107",
          padding: "48px 20px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(30px, 6vw, 52px)",
              color: "#0A1628",
              marginBottom: 10,
            }}
          >
            BUTUH SEDOT WC TERDEKAT SEKARANG?
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "rgba(10,22,40,0.65)",
              marginBottom: 24,
            }}
          >
            Tim kami siap 24 jam di Jakarta, Bogor, Depok, Tangerang, dan
            Bekasi. Hubungi sekarang untuk penanganan cepat.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="tel:08129393996"
              onClick={() => trackKonversi("CTA_Telp")}
              style={{ textDecoration: "none" }}
            >
              <button
                style={{
                  background: "#0A1628",
                  color: "white",
                  border: "none",
                  padding: "13px 28px",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Icons.Phone size={16} color="white" />
                Telepon Sekarang
              </button>
            </a>
            <a
              href="https://wa.me/628129393996"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackKonversi("CTA_WA")}
              style={{ textDecoration: "none" }}
            >
              <button
                style={{
                  background: "#25D366",
                  color: "white",
                  border: "none",
                  padding: "13px 28px",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Icons.WhatsApp size={18} color="white" />
                Chat WhatsApp
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="footer-pad"
        style={{ background: "#0A1628", padding: "36px 20px 24px" }}
      >
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div
            className="grid-footer"
            style={{
              paddingBottom: 24,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Kolom 1: Brand & Deskripsi */}
            <div>
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 22,
                  color: "white",
                  marginBottom: 6,
                  letterSpacing: "0.02em",
                }}
              >
                SEDOT WC SINAR JAYA
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.65,
                  maxWidth: 380,
                }}
              >
                Jasa Sedot WC &amp; Pelancaran Saluran Mampet Profesional Area
                Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi).
              </p>
            </div>

            {/* Kolom 2: Navigasi */}
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#FFC107",
                  marginBottom: 10,
                }}
              >
                Navigasi
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {[
                  ["Layanan", "#layanan"],
                  ["Armada", "#armada"],
                  ["Wilayah Jabodetabek", "#wilayah"],
                  ["Pertanyaan (FAQ)", "#faq"],
                  ["Hubungi Kami", "#beranda"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="nav-link"
                    style={{ fontSize: 13 }}
                  >
                    {label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => setPrivasiOpen(true)}
                  className="nav-link"
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    fontSize: 13,
                    textAlign: "left",
                    fontFamily: "inherit",
                  }}
                >
                  Kebijakan Privasi
                </button>
              </div>
            </div>

            {/* Kolom 3: Kontak & Pool */}
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#FFC107",
                  marginBottom: 10,
                }}
              >
                Kontak &amp; Operasional
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.65)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <a
                  href="tel:08129393996"
                  onClick={() => trackKonversi("Footer_Telp")}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "122px 12px 1fr",
                    alignItems: "center",
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <Icons.Phone size={14} color="#FFC107" />
                    Hotline
                  </span>
                  <span>:</span>
                  <span>0812-9393-996</span>
                </a>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "122px 12px 1fr",
                    alignItems: "center",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <Icons.Pin size={14} color="#FFC107" />
                    Pool Armada
                  </span>
                  <span>:</span>
                  <span>Kota Bekasi, Jawa Barat</span>
                </div>
              </div>
            </div>
          </div>

          {/* Baris Copyright */}
          <div
            className="footer-copy"
            style={{
              paddingTop: 16,
              textAlign: "center",
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
            }}
          >
            © 2026 Sedot WC Sinar Jaya. All rights reserved.
          </div>
        </div>
      </footer>

      {/* FLOATING WA (desktop) */}
      <a
        href="https://wa.me/628129393996"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackKonversi("Floating_WA")}
        className="hide-mobile"
      >
        <button className="floating-wa" title="Chat WhatsApp">
          <Icons.WhatsApp size={26} color="white" />
        </button>
      </a>

      {/* MOBILE BOTTOM BAR */}
      <div
        className="mobile-bottom-bar show-mobile"
        style={{ paddingBottom: "max(10px, env(safe-area-inset-bottom))" }}
      >
        <a
          href="tel:08129393996"
          onClick={() => trackKonversi("MobileBar_Telp")}
          style={{ textDecoration: "none", flex: 1 }}
        >
          <button
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 11,
              background: "#0A1628",
              color: "white",
              border: "none",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Icons.Phone size={15} color="white" />
            Telepon
          </button>
        </a>
        <a
          href="https://wa.me/628129393996"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackKonversi("MobileBar_WA")}
          style={{ textDecoration: "none", flex: 1 }}
        >
          <button
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: 11,
              background: "#25D366",
              color: "white",
              border: "none",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Icons.WhatsApp size={17} color="white" />
            WhatsApp
          </button>
        </a>
      </div>
    </div>
  );
}