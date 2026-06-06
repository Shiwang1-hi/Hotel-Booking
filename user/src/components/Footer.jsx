import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

/* ═══════════════════════════════════════════════════════════
   WANDERSTAY — INDUSTRY-LEVEL PREMIUM FOOTER
   Aesthetic: Luxury Dark / Editorial Travel
   Fonts: Cormorant Garamond (display) + Syne (UI)
═══════════════════════════════════════════════════════════ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Syne:wght@400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --crimson:      #C41E3A;
  --crimson-deep: #8B0000;
  --crimson-glow: #E8364F;
  --crimson-mist: rgba(196,30,58,0.12);
  --gold:         #C9A84C;
  --gold-light:   #E8C97A;
  --ink:          #060A10;
  --ink-2:        #0C1219;
  --ink-3:        #111827;
  --slate-1:      rgba(255,255,255,0.55);
  --slate-2:      rgba(255,255,255,0.30);
  --slate-3:      rgba(255,255,255,0.08);
  --slate-4:      rgba(255,255,255,0.04);
  --border:       rgba(255,255,255,0.07);
  --border-hover: rgba(196,30,58,0.35);
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-ui:      'Syne', system-ui, sans-serif;
  --ease-out:     cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* ─── ROOT ─────────────────────────────────────────── */
.wf {
  background: var(--ink);
  color: var(--slate-1);
  font-family: var(--font-ui);
  position: relative;
  isolation: isolate;
  overflow: hidden;
}

.wf-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(80px);
  opacity: 0.55;
  z-index: 0;
}
.wf-orb-1 {
  width: 500px; height: 500px;
  top: -150px; left: -100px;
  background: radial-gradient(circle, rgba(196,30,58,0.22) 0%, transparent 70%);
}
.wf-orb-2 {
  width: 400px; height: 400px;
  bottom: 100px; right: -80px;
  background: radial-gradient(circle, rgba(59,100,180,0.14) 0%, transparent 70%);
}
.wf-orb-3 {
  width: 300px; height: 300px;
  top: 40%; left: 50%;
  background: radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%);
}

.wf::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.022;
  pointer-events: none;
  z-index: 1;
}

/* ─── NEWSLETTER BANNER ───────────────────────────── */
.wf-banner {
  position: relative;
  z-index: 2;
  padding: 88px 32px 80px;
  text-align: center;
  border-bottom: 1px solid var(--border);
  background:
    radial-gradient(ellipse 80% 60% at 50% 0%, rgba(196,30,58,0.16) 0%, transparent 70%),
    linear-gradient(180deg, rgba(196,30,58,0.04) 0%, transparent 100%);
}

.wf-banner::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    -55deg,
    transparent,
    transparent 28px,
    rgba(255,255,255,0.018) 28px,
    rgba(255,255,255,0.018) 29px
  );
  pointer-events: none;
}

.wf-banner-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 20px;
}
.wf-banner-eyebrow::before,
.wf-banner-eyebrow::after {
  content: '';
  display: block;
  width: 28px;
  height: 1px;
  background: var(--gold);
  opacity: 0.5;
}

.wf-banner h2 {
  font-family: var(--font-display);
  font-size: clamp(36px, 6vw, 68px);
  font-weight: 600;
  color: #fff;
  line-height: 1.1;
  letter-spacing: -0.5px;
  margin-bottom: 16px;
}
.wf-banner h2 em {
  font-style: italic;
  color: var(--crimson-glow);
}

.wf-banner p {
  font-size: 16px;
  color: var(--slate-2);
  max-width: 560px;
  margin: 0 auto 36px;
  line-height: 1.75;
  font-weight: 400;
}

.wf-form {
  display: flex;
  justify-content: center;
  gap: 0;
  max-width: 480px;
  margin: 0 auto;
}
.wf-input-wrap { flex: 1; }
.wf-input {
  width: 100%;
  padding: 18px 22px;
  background: rgba(255,255,255,0.055);
  border: 1px solid var(--border);
  border-right: none;
  border-radius: 14px 0 0 14px;
  color: #fff;
  font-family: var(--font-ui);
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s, background 0.3s;
  backdrop-filter: blur(16px);
}
.wf-input::placeholder { color: rgba(255,255,255,0.3); }
.wf-input:focus {
  background: rgba(255,255,255,0.08);
  border-color: rgba(196,30,58,0.5);
}
.wf-submit {
  padding: 18px 28px;
  background: linear-gradient(135deg, var(--crimson) 0%, var(--crimson-deep) 100%);
  border: none;
  border-radius: 0 14px 14px 0;
  color: #fff;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s var(--ease-out);
  white-space: nowrap;
  position: relative;
  overflow: hidden;
}
.wf-submit::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.wf-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(196,30,58,0.45);
}
.wf-submit:hover::after { opacity: 1; }

/* ─── TRUST BAR ─────────────────────────────────── */
.wf-trust {
  position: relative;
  z-index: 2;
  border-bottom: 1px solid var(--border);
}
.wf-trust-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  justify-content: center;
  align-items: stretch;
}
.wf-trust-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 24px 20px;
  transition: background 0.3s;
}
.wf-trust-item + .wf-trust-item {
  border-left: 1px solid var(--border);
}
.wf-trust-item:hover { background: var(--slate-4); }
.wf-trust-icon {
  width: 42px; height: 42px;
  border-radius: 12px;
  background: var(--crimson-mist);
  border: 1px solid rgba(196,30,58,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}
.wf-trust-text strong {
  display: block;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 2px;
}
.wf-trust-text span {
  font-size: 11.5px;
  color: var(--slate-2);
}

@media(max-width: 700px) {
  .wf-trust-inner { flex-direction: column; }
  .wf-trust-item + .wf-trust-item { border-left: none; border-top: 1px solid var(--border); }
}

/* ─── MAIN GRID ──────────────────────────────────── */
.wf-main {
  position: relative;
  z-index: 2;
  max-width: 1400px;
  margin: 0 auto;
  padding: 80px 32px 64px;
  display: grid;
  grid-template-columns:
    2fr
    1fr
    1fr
    1fr
    1.5fr;
  gap: 24px;
}

@media(max-width: 1100px) {
  .wf-main { grid-template-columns: 1fr 1fr 1fr; }
}
@media(max-width: 680px) {
  .wf-main { grid-template-columns: 1fr; }
}

.wf-col + .wf-col {
  border-left: 1px solid var(--border);
  padding-left: 32px;
}

.wf-col {
  padding-right: 32px;
  min-width: 0;
}

@media(max-width: 1100px) {
  .wf-col + .wf-col { border-left: none; padding-left: 0; }
  .wf-col { padding: 28px 0; border-bottom: 1px solid var(--border); }
}

/* ─── BRAND COL ──────────────────────────────────── */
.wf-logo {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 10px;
}
.wf-logo-mark {
  width: 50px; height: 50px;
  border-radius: 15px;
  background: linear-gradient(145deg, var(--crimson) 0%, var(--crimson-deep) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  box-shadow:
    0 8px 24px rgba(196,30,58,0.45),
    inset 0 1px 0 rgba(255,255,255,0.15);
  flex-shrink: 0;
}
.wf-logo-text {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.5px;
}
.wf-logo-sub {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 3.5px;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 20px;
}
.wf-brand-desc {
  font-size: 14px;
  line-height: 1.85;
  color: rgba(255,255,255,0.38);
  margin-bottom: 30px;
  max-width: 280px;
}
.wf-socials {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}
.wf-social {
  width: 40px; height: 40px;
  border-radius: 11px;
  border: 1px solid var(--border);
  background: var(--slate-4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  text-decoration: none;
  color: var(--slate-2);
  transition: all 0.3s var(--ease-out);
  position: relative;
  overflow: hidden;
}
.wf-social::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--crimson), var(--crimson-deep));
  opacity: 0;
  transition: opacity 0.3s;
}
.wf-social span { position: relative; z-index: 1; }
.wf-social:hover {
  color: #fff;
  border-color: transparent;
  transform: translateY(-4px) scale(1.1);
  box-shadow: 0 10px 24px rgba(196,30,58,0.38);
}
.wf-social:hover::before { opacity: 1; }

.wf-apps { display: flex; flex-direction: column; gap: 10px; }
.wf-app-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 13px;
  background: var(--slate-4);
  text-decoration: none;
  transition: all 0.3s var(--ease-out);
  width: fit-content;
}
.wf-app-badge:hover {
  border-color: var(--border-hover);
  background: var(--crimson-mist);
  transform: translateX(4px);
}
.wf-app-badge-icon { font-size: 22px; }
.wf-app-badge-sub {
  font-size: 9px;
  color: var(--slate-2);
  letter-spacing: 0.5px;
}
.wf-app-badge-name {
  font-size: 13px;
  font-weight: 600;
  color: #fff;
}

/* ─── COLUMN HEADINGS ───────────────────────────── */
.wf-col-title {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #fff;
  margin-bottom: 24px;
  position: relative;
  padding-bottom: 14px;
}
.wf-col-title::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 32px; height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--crimson), transparent);
}

/* ─── LINK LISTS ─────────────────────────────────── */
.wf-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* Unified style for both <a> and <button> nav links */
.wf-links a,
.wf-link-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 9px;
  color: rgba(255,255,255,0.42);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 500;
  transition: all 0.25s var(--ease-out);
  width: 100%;
  background: transparent;
  border: none;
  cursor: pointer;
  font-family: var(--font-ui);
  text-align: left;
}
.wf-links a::before,
.wf-link-btn::before {
  content: '';
  display: block;
  width: 5px; height: 5px;
  border-radius: 50%;
  background: var(--crimson);
  flex-shrink: 0;
  opacity: 0.5;
  transition: transform 0.25s, opacity 0.25s;
}
.wf-links a:hover,
.wf-link-btn:hover {
  color: #fff;
  background: var(--crimson-mist);
  padding-left: 16px;
}
.wf-links a:hover::before,
.wf-link-btn:hover::before {
  transform: scale(1.4);
  opacity: 1;
}

.wf-pill {
  margin-left: auto;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 3px 8px;
  border-radius: 999px;
  text-transform: uppercase;
}
.wf-pill-new {
  background: rgba(196,30,58,0.2);
  border: 1px solid rgba(196,30,58,0.4);
  color: #f87171;
}
.wf-pill-hot {
  background: rgba(245,158,11,0.18);
  border: 1px solid rgba(245,158,11,0.35);
  color: #fbbf24;
}

/* ─── CONTACT COL — REDESIGNED ──────────────────── */
.wf-contact-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.wf-contact-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  background: rgba(255,255,255,0.028);
  border: 1px solid var(--border);
  border-radius: 14px;
  transition: all 0.3s var(--ease-out);
  width: 100%;
  overflow: hidden;
}
.wf-contact-card:hover {
  border-color: var(--border-hover);
  background: var(--crimson-mist);
}

.wf-contact-ico {
  width: 38px; height: 38px;
  border-radius: 10px;
  background: var(--crimson-mist);
  border: 1px solid rgba(196,30,58,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
  margin-top: 1px;
}

.wf-contact-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.wf-contact-body strong {
  color: rgba(255,255,255,0.75);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
}
.wf-contact-body span,
.wf-contact-body a {
  font-size: 13px;
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
  line-height: 1.7;
  word-break: break-word;
}
.wf-contact-body a:hover { color: var(--crimson-glow); }

/* Support hours box */
.wf-hours-box {
  background: rgba(255,255,255,0.028);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 16px 18px;
  overflow: hidden;
}
.wf-hours-title {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}
.wf-hours-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 12.5px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
}
.wf-hours-row:last-child { border-bottom: none; }
.wf-hours-row .day { color: rgba(255,255,255,0.38); }
.wf-hours-row .time {
  color: rgba(255,255,255,0.65);
  font-weight: 600;
  font-size: 12px;
}
.wf-hours-row .badge-open {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  font-weight: 700;
  color: #4ade80;
  background: rgba(74,222,128,0.1);
  border: 1px solid rgba(74,222,128,0.2);
  padding: 2px 8px;
  border-radius: 999px;
}
.wf-hours-row .badge-open::before {
  content: '';
  display: block;
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #4ade80;
  animation: pulse-green 1.8s infinite;
}
@keyframes pulse-green {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.75); }
}

/* ─── AWARDS STRIP ──────────────────────────────── */
.wf-awards-section {
  position: relative;
  z-index: 2;
  border-top: 1px solid var(--border);
  padding: 0 32px;
}
.wf-awards-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
@media(max-width: 768px) {
  .wf-awards-inner { grid-template-columns: 1fr 1fr; }
}
.wf-award {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 18px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--slate-4);
  transition: all 0.35s var(--ease-out);
  cursor: default;
}
.wf-award:hover {
  border-color: var(--border-hover);
  background: var(--crimson-mist);
  transform: translateY(-5px);
  box-shadow: 0 16px 36px rgba(0,0,0,0.4);
}
.wf-award-icon { font-size: 26px; }
.wf-award-label strong {
  display: block;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 3px;
}
.wf-award-label span {
  font-size: 11.5px;
  color: rgba(255,255,255,0.35);
}

/* ─── BOTTOM BAR ─────────────────────────────────── */
.wf-bottom-wrap {
  position: relative;
  z-index: 2;
  border-top: 1px solid var(--border);
}
.wf-bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.wf-copy {
  font-size: 12.5px;
  color: rgba(255,255,255,0.28);
}
.wf-copy strong { color: rgba(255,255,255,0.5); }
.wf-made {
  font-size: 11.5px;
  color: rgba(255,255,255,0.2);
  margin-top: 3px;
}
.wf-payments {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.wf-pay {
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--slate-4);
  font-size: 11.5px;
  color: rgba(255,255,255,0.45);
  font-weight: 600;
  letter-spacing: 0.3px;
  transition: all 0.2s;
}
.wf-pay:hover {
  border-color: rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.7);
}
.wf-legal {
  display: flex;
  gap: 20px;
}
.wf-legal a {
  font-size: 12.5px;
  color: rgba(255,255,255,0.28);
  text-decoration: none;
  transition: color 0.2s;
  font-weight: 500;
}
.wf-legal a:hover { color: var(--crimson-glow); }

/* ─── SCROLL-TO-TOP ──────────────────────────────── */
.wf-scroll-btn {
  position: fixed;
  bottom: 28px; right: 28px;
  z-index: 999;
  width: 48px; height: 48px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--crimson), var(--crimson-deep));
  color: #fff;
  font-size: 18px;
  cursor: pointer;
  box-shadow:
    0 8px 24px rgba(196,30,58,0.4),
    inset 0 1px 0 rgba(255,255,255,0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s var(--ease-spring);
  opacity: 0;
  transform: translateY(10px);
}
.wf-scroll-btn.visible {
  opacity: 1;
  transform: translateY(0);
}
.wf-scroll-btn:hover {
  transform: translateY(-5px) scale(1.1);
  box-shadow: 0 14px 32px rgba(196,30,58,0.5);
}

/* ─── SUCCESS ─────────────────────────────────────── */
.wf-success-msg {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 22px;
  background: rgba(34,197,94,0.12);
  border: 1px solid rgba(34,197,94,0.25);
  border-radius: 14px;
  color: #86efac;
  font-size: 14px;
  font-weight: 600;
}

/* ─── RESPONSIVE ─────────────────────────────────── */
@media(max-width: 520px) {
  .wf-banner { padding: 64px 20px 56px; }
  .wf-form { flex-direction: column; }
  .wf-input { border-right: 1px solid var(--border); border-radius: 14px; }
  .wf-submit { border-radius: 14px; padding: 16px 24px; }
  .wf-bottom { flex-direction: column; align-items: flex-start; }
}
`;

/* ─── DATA ──────────────────────────────────────── */
const explore = [
  { label: "Hotels in Delhi",   location: "Delhi" },
  { label: "Hotels in Goa",     location: "Goa",    badge: "hot" },
  { label: "Hotels in Mumbai",  location: "Mumbai" },
  { label: "Hotels in Kerala",  location: "Kerala" },
  { label: "Hotels in Manali",  location: "Manali", badge: "new" },
];

const services = [
  { label: "Hotel Listings",    to: "/hotel-listings" },
  { label: "Tour Packages",     to: "/tour-packages" },
  { label: "Airport Transfers", to: "/airport-transfers" },
  { label: "Travel Insurance",  to: "/travel-insurance" },
];

const company = [
  { label: "About Us",          to: "/about" },
  { label: "Careers",           to: "/careers",   badge: "new" },
  { label: "Affiliate Program", to: "/affiliate" },
  { label: "Sustainability",    to: "/sustainability" },
];

const trust = [
  { icon: "🛡️", title: "Secure Payments", sub: "SSL encrypted" },
  { icon: "💰", title: "Best Price",       sub: "Lowest rates" },
  { icon: "📞", title: "24/7 Support",     sub: "Always available" },
];

const awards = [
  { icon: "🏆", title: "Best Travel Platform", sub: "India Travel Awards" },
  { icon: "⭐", title: "4.9 / 5 Rating",       sub: "50k+ verified reviews" },
  { icon: "🔒", title: "Secure Booking",        sub: "SSL protected" },
  { icon: "🌿", title: "Eco Friendly",          sub: "Carbon neutral" },
];

const socials = [
  { icon: "𝕏",  label: "Twitter" },
  { icon: "f",  label: "Facebook" },
  { icon: "◎", label: "Instagram" },
  { icon: "▶", label: "YouTube" },
  { icon: "in", label: "LinkedIn" },
];

const payments = ["Visa", "Mastercard", "UPI", "Paytm"];

/* ─── COMPONENT ─────────────────────────────────── */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [scrollVisible, setScrollVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrollVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
  };

  const LinkItem = ({ label, badge, location, to }) => (
    <li>
      <button
        type="button"
        className="wf-link-btn"
        onClick={() => {
          if (location) navigate(`/?location=${location}`);
          if (to) navigate(to);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        {label}
        {badge === "new" && <span className="wf-pill wf-pill-new">New</span>}
        {badge === "hot" && <span className="wf-pill wf-pill-hot">Hot</span>}
      </button>
    </li>
  );

  return (
    <>
      <style>{CSS}</style>

      <footer className="wf">
        <div className="wf-orb wf-orb-1" />
        <div className="wf-orb wf-orb-2" />
        <div className="wf-orb wf-orb-3" />

        {/* ── NEWSLETTER ── */}
        <div className="wf-banner">
          <div className="wf-banner-eyebrow"><span />Exclusive Deals<span /></div>
          <h2>Travel <em>Smarter</em>,<br />Stay Better ✈️</h2>
          <p>
            Get exclusive hotel deals, early discounts, luxury stays
            and insider travel tips directly in your inbox.
          </p>
          {subscribed ? (
            <div className="wf-success-msg">✅ You're subscribed — welcome aboard!</div>
          ) : (
            <form className="wf-form" onSubmit={handleSubmit}>
              <div className="wf-input-wrap">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="wf-input"
                  value={email}
                  required
                  autoComplete="email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button type="submit" className="wf-submit">Subscribe Free →</button>
            </form>
          )}
        </div>

        {/* ── TRUST BAR ── */}
        <div className="wf-trust">
          <div className="wf-trust-inner">
            {trust.map((item) => (
              <div className="wf-trust-item" key={item.title}>
                <div className="wf-trust-icon">{item.icon}</div>
                <div className="wf-trust-text">
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN GRID ── */}
        <div className="wf-main">

          {/* Brand */}
          <div className="wf-col">
            <div className="wf-logo">
              <div className="wf-logo-mark">🏨</div>
              <span className="wf-logo-text">WanderStay</span>
            </div>
            <div className="wf-logo-sub">India's Premium Hotel Booking Platform</div>
            <p className="wf-brand-desc">
              WanderStay helps travellers discover luxury hotels, resorts
              and budget stays across India with premium experience and
              secure booking.
            </p>
            <div className="wf-socials">
              {socials.map((s) => (
                <a href="/" key={s.label} className="wf-social" aria-label={s.label}>
                  <span>{s.icon}</span>
                </a>
              ))}
            </div>
            <div className="wf-apps">
              <a href="/" className="wf-app-badge">
                <span className="wf-app-badge-icon">🍎</span>
                <div>
                  <div className="wf-app-badge-sub">Download on the</div>
                  <div className="wf-app-badge-name">App Store</div>
                </div>
              </a>
              <a href="/" className="wf-app-badge">
                <span className="wf-app-badge-icon">▶</span>
                <div>
                  <div className="wf-app-badge-sub">Get it on</div>
                  <div className="wf-app-badge-name">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="wf-col">
            <div className="wf-col-title">Explore</div>
            <ul className="wf-links">
              {explore.map((item) => <LinkItem key={item.label} {...item} />)}
            </ul>
          </div>

          {/* Services */}
          <div className="wf-col">
            <div className="wf-col-title">Services</div>
            <ul className="wf-links">
              {services.map((item) => <LinkItem key={item.label} {...item} />)}
            </ul>
          </div>

          {/* Company */}
          <div className="wf-col">
            <div className="wf-col-title">Company</div>
            <ul className="wf-links">
              {company.map((item) => <LinkItem key={item.label} {...item} />)}
            </ul>
          </div>

          {/* Contact — redesigned */}
          <div className="wf-col">
            <div className="wf-col-title">Contact</div>

            <div className="wf-contact-list">
              <div className="wf-contact-card">
                <div className="wf-contact-ico">📍</div>
                <div className="wf-contact-body">
                  <strong>Head Office</strong>
                  <span>Connaught Place, New Delhi</span>
                  <span>India — 110001</span>
                </div>
              </div>

              <div className="wf-contact-card">
                <div className="wf-contact-ico">📞</div>
                <div className="wf-contact-body">
                  <strong>Phone Support</strong>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
              </div>

              <div className="wf-contact-card">
                <div className="wf-contact-ico">✉️</div>
                <div className="wf-contact-body">
                  <strong>Email Us</strong>
                  <a href="mailto:support@wanderstay.in">support@wanderstay.in</a>
                </div>
              </div>
            </div>

            <div className="wf-hours-box">
              <div className="wf-hours-title">Support Hours</div>
              <div className="wf-hours-row">
                <span className="day">Mon – Fri</span>
                <span className="time">9 AM – 10 PM</span>
              </div>
              <div className="wf-hours-row">
                <span className="day">Sat – Sun</span>
                <span className="time">10 AM – 8 PM</span>
              </div>
              <div className="wf-hours-row">
                <span className="day">Emergency</span>
                <span className="badge-open">24 / 7 Live</span>
              </div>
            </div>
          </div>

        </div>

        {/* ── AWARDS ── */}
        <div className="wf-awards-section">
          <div className="wf-awards-inner">
            {awards.map((a) => (
              <div className="wf-award" key={a.title}>
                <span className="wf-award-icon">{a.icon}</span>
                <div className="wf-award-label">
                  <strong>{a.title}</strong>
                  <span>{a.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM ── */}
        <div className="wf-bottom-wrap">
          <div className="wf-bottom">
            <div>
              <div className="wf-copy">© 2026 <strong>WanderStay</strong>. All rights reserved.</div>
              <div className="wf-made">Made with ❤️ in India</div>
            </div>
            <div className="wf-payments">
              {payments.map((p) => <span key={p} className="wf-pay">{p}</span>)}
            </div>
            <div className="wf-legal">
              <a href="/">Privacy</a>
              <a href="/">Terms</a>
              <a href="/">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      <button
        className={`wf-scroll-btn${scrollVisible ? " visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </>
  );
}