"use client";

import Image from "next/image";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import { AIBadge } from "@/components/ui-custom/AIBadge";

type Spec = { label: string; value: string };
type Action = {
  label: string;
  type: "contact" | "external" | "store" | "detail";
  href?: string;
};

type Props = {
  visual: "oif" | "incubation" | "fiches" | "tbs" | "ibf" | "gov" | "cap" | "operations" | "cevelab" | "determines" | "akto" | "datastudio";
  badge: string;
  badgeType: "dev" | "live" | "done";
  hasAI?: boolean;
  category: string;
  role: string;
  title: string;
  subtitle?: string;
  description: string;
  specs: Spec[];
  stack: string[];
  actions: Action[];
  capImageAlt?: string;
  index?: number;
};

/* ── palette constants ── */
const CREAM = "var(--sp-blanc)";
const COPPER = "var(--sp-or-jalon)";
const C_SOFT = "color-mix(in srgb, var(--sp-or-jalon) 70%, transparent)";
const GOLD = "var(--sp-or-jalon)";

/* ────────────────────────────────────────
   SVG visuals
   ──────────────────────────────────────── */

function OifVisual() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "320px", height: "auto", opacity: 0.85 }}>
      <g fill="none" stroke={C_SOFT} strokeWidth="1">
        <line x1="160" y1="30" x2="60" y2="80"/>
        <line x1="160" y1="30" x2="160" y2="80"/>
        <line x1="160" y1="30" x2="260" y2="80"/>
        <line x1="60" y1="100" x2="60" y2="135"/>
        <line x1="160" y1="100" x2="160" y2="135"/>
        <line x1="260" y1="100" x2="260" y2="135"/>
        <line x1="40" y1="150" x2="280" y2="150" strokeDasharray="2,3" opacity="0.4"/>
      </g>
      <circle cx="160" cy="30" r="12" fill={COPPER}/>
      <text x="160" y="34" textAnchor="middle" fill={CREAM} fontFamily="var(--sp-font-mono)" fontSize="8" fontWeight="500">SCS</text>
      <rect x="40" y="80" width="40" height="20" fill="color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 40%, transparent)" strokeWidth="0.5"/>
      <text x="60" y="93" textAnchor="middle" fill={CREAM} fontFamily="var(--sp-font-mono)" fontSize="8">Coord.</text>
      <rect x="140" y="80" width="40" height="20" fill="color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 40%, transparent)" strokeWidth="0.5"/>
      <text x="160" y="93" textAnchor="middle" fill={CREAM} fontFamily="var(--sp-font-mono)" fontSize="8">Partn.</text>
      <rect x="240" y="80" width="40" height="20" fill="color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 40%, transparent)" strokeWidth="0.5"/>
      <text x="260" y="93" textAnchor="middle" fill={CREAM} fontFamily="var(--sp-font-mono)" fontSize="8">Lect.</text>
      <g fontFamily="var(--sp-font-mono)" fontSize="7" fill="color-mix(in srgb, var(--sp-sur-sombre) 60%, transparent)">
        <text x="60" y="148" textAnchor="middle">Cluster A</text>
        <text x="160" y="148" textAnchor="middle">Cluster B</text>
        <text x="260" y="148" textAnchor="middle">Cluster C</text>
        <text x="160" y="170" textAnchor="middle" fill={COPPER}>Indicateurs · Architecture modulaire</text>
      </g>
    </svg>
  );
}

function IncubationVisual() {
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      {/* Header line */}
      <line x1="18" y1="22" x2="262" y2="22" stroke={C_SOFT} strokeWidth="0.8"/>
      <text x="140" y="17" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={COPPER} fontWeight="500" letterSpacing="0.09em">PLATFORM ORCHESTRATION</text>
      {/* Col 1: FORMATION */}
      <rect x="18" y="28" width="72" height="124" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="54" y="41" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={C_SOFT} fontWeight="500" letterSpacing="0.08em">FORMATION</text>
      <rect x="26" y="48" width="56" height="16" fill="color-mix(in srgb, var(--sp-or-jalon) 22%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 45%, transparent)" strokeWidth="0.5" rx="2"/>
      <text x="54" y="59" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6" fill="color-mix(in srgb, var(--sp-sur-sombre) 65%, transparent)">Module GAR</text>
      <rect x="26" y="68" width="56" height="16" fill="color-mix(in srgb, var(--sp-or-jalon) 16%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 35%, transparent)" strokeWidth="0.5" rx="2"/>
      <text x="54" y="79" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6" fill="color-mix(in srgb, var(--sp-sur-sombre) 65%, transparent)">Incubation</text>
      <rect x="26" y="88" width="56" height="16" fill="color-mix(in srgb, var(--sp-or-jalon) 10%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 28%, transparent)" strokeWidth="0.5" rx="2"/>
      <text x="54" y="99" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6" fill="color-mix(in srgb, var(--sp-sur-sombre) 65%, transparent)">SMART KPIs</text>
      <text x="54" y="142" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="13"
        fill={C_SOFT} opacity="0.55">↓</text>
      {/* Col 2: PILOTAGE */}
      <rect x="104" y="28" width="72" height="124" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="140" y="41" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={C_SOFT} fontWeight="500" letterSpacing="0.08em">PILOTAGE</text>
      {[48, 63, 78, 93].map((y, i) => (
        <g key={y}>
          <rect x="112" y={y} width={30 + (3 - i) * 5} height="9"
            fill="color-mix(in srgb, var(--sp-or-jalon) 28%, transparent)" rx="1"/>
          <rect x={142 + (3 - i) * 5} y={y} width={28 - (3 - i) * 5} height="9"
            fill="color-mix(in srgb, var(--sp-sur-sombre) 7%, transparent)" rx="1"/>
        </g>
      ))}
      <text x="140" y="142" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="13"
        fill={C_SOFT} opacity="0.55">↓</text>
      {/* Col 3: ANALYSE */}
      <rect x="190" y="28" width="72" height="124" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="226" y="41" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={C_SOFT} fontWeight="500" letterSpacing="0.08em">ANALYSE</text>
      <circle cx="226" cy="82" r="24" fill="color-mix(in srgb, var(--sp-or-jalon) 9%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" strokeWidth="1"/>
      <circle cx="218" cy="77" r="5" fill="color-mix(in srgb, var(--sp-or-jalon) 45%, transparent)"/>
      <circle cx="231" cy="72" r="4" fill="color-mix(in srgb, var(--sp-or-jalon) 32%, transparent)"/>
      <circle cx="234" cy="86" r="6" fill="color-mix(in srgb, var(--sp-or-jalon) 55%, transparent)"/>
      <text x="226" y="116" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 40%, transparent)">IA encadrée</text>
      <text x="226" y="142" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="13"
        fill={C_SOFT} opacity="0.55">↓</text>
      {/* Bottom label */}
      <text x="140" y="175" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6"
        fill={COPPER} opacity="0.65" letterSpacing="0.05em">50+ ENDPOINTS · RLS · CRON ALERTES</text>
    </svg>
  );
}

function FichesVisual() {
  const sections = ["Statut", "Coopération", "Politique", "Économie", "Numérique", "Langue"];
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      <text x="14" y="14" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={COPPER} fontWeight="500" letterSpacing="0.1em">FICHES PAYS · SOURCE DE VÉRITÉ UNIQUE</text>
      <text x="266" y="14" textAnchor="end" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={GOLD} fontWeight="500">90 PAYS</text>
      {/* Fiche longue : la source */}
      <rect x="14" y="24" width="118" height="132" fill="color-mix(in srgb, var(--sp-sur-sombre) 6%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 45%, transparent)" strokeWidth="0.9" rx="3"/>
      <text x="22" y="36" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill={COPPER} letterSpacing="0.08em" fontWeight="500">FICHE LONGUE · v2</text>
      {sections.map((sct, i) => {
        const y = 44 + i * 18;
        return (
          <g key={sct}>
            <rect x="22" y={y} width="102" height="13" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
              stroke="color-mix(in srgb, var(--sp-sur-sombre) 14%, transparent)" strokeWidth="0.5" rx="1.5"/>
            <text x="27" y={y + 9} fontFamily="var(--sp-font-mono)" fontSize="5"
              fill="color-mix(in srgb, var(--sp-sur-sombre) 60%, transparent)">{sct}</text>
            <rect x="74" y={y + 4.5} width={i % 2 ? 26 : 38} height="3.5" rx="1"
              fill="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)"/>
            {i === 3 && (
              <circle cx="118" cy={y + 6.5} r="2.6" fill="color-mix(in srgb, var(--sp-or-jalon) 65%, transparent)"/>
            )}
          </g>
        );
      })}
      <text x="22" y="152" fontFamily="var(--sp-font-mono)" fontSize="4.6"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 45%, transparent)">source · millésime · suggestion tracée</text>
      {/* Flèches de dérivation */}
      {[52, 94, 136].map((y, i) => (
        <g key={i}>
          <line x1="132" y1="90" x2="150" y2={y} stroke="color-mix(in srgb, var(--sp-or-jalon) 45%, transparent)" strokeWidth="0.8"/>
          <path d={`M150 ${y} l-4 -2 v4 z`} fill="color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)"/>
        </g>
      ))}
      {/* Trois formats générés */}
      {[
        { y: 40, t: "SYNTHÉTIQUE", sub: "1 page · infographie" },
        { y: 82, t: "LONGUE · WORD", sub: "typographie conforme" },
        { y: 124, t: "COMMUNICATION", sub: "chiffres · témoignage" },
      ].map((f) => (
        <g key={f.t}>
          <rect x="152" y={f.y} width="114" height="30" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
            stroke="color-mix(in srgb, var(--sp-or-jalon) 32%, transparent)" strokeWidth="0.7" rx="2.5"/>
          <text x="160" y={f.y + 11} fontFamily="var(--sp-font-mono)" fontSize="5.5"
            fill={COPPER} letterSpacing="0.08em" fontWeight="500">{f.t}</text>
          <text x="160" y={f.y + 22} fontFamily="var(--sp-font-mono)" fontSize="4.8"
            fill="color-mix(in srgb, var(--sp-sur-sombre) 50%, transparent)">{f.sub}</text>
          <rect x="236" y={f.y + 7} width="22" height="16" rx="2"
            fill="color-mix(in srgb, var(--sp-or-jalon) 14%, transparent)"
            stroke="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" strokeWidth="0.5"/>
          <text x="247" y={f.y + 18} textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5" fill={GOLD} fontWeight="700">DOCX</text>
        </g>
      ))}
      <text x="140" y="170" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 35%, transparent)" letterSpacing="0.06em">IA : PROPOSE ET POINTE, N'ÉCRIT JAMAIS · RLS · AUDIT · 800 TESTS</text>
    </svg>
  );
}

function TbsVisual() {
  const links = ["Vision", "Prog.", "Sect.", "Indic.", "Projets", "Suivi", "Résult.", "Éval.", "Capit.", "Impacts"];
  const bars = [
    { label: "DEM-01", v: 0.82, ok: true },
    { label: "EDU-04", v: 0.58, ok: false },
    { label: "EAU-02", v: 0.91, ok: true },
    { label: "SAN-03", v: 0.47, ok: false },
  ];
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      <text x="14" y="14" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={COPPER} fontWeight="500" letterSpacing="0.1em">TBS-PDC · CHAÎNE GAR · 10 MAILLONS</text>
      <text x="266" y="14" textAnchor="end" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={GOLD} fontWeight="500">● EN PRODUCTION</text>
      {/* Chaîne des résultats */}
      <line x1="20" y1="34" x2="260" y2="34" stroke="color-mix(in srgb, var(--sp-or-jalon) 35%, transparent)" strokeWidth="0.8"/>
      {links.map((l, i) => {
        const x = 20 + i * (240 / 9);
        const done = i < 6;
        return (
          <g key={l}>
            <circle cx={x} cy="34" r={done ? 3.2 : 2.6}
              fill={done ? "color-mix(in srgb, var(--sp-or-jalon) 70%, transparent)" : "color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)"}
              stroke="color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)" strokeWidth="0.8"/>
            <text x={x} y="46" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="4.6"
              fill="color-mix(in srgb, var(--sp-sur-sombre) 55%, transparent)">{l}</text>
          </g>
        );
      })}
      {/* Panneau indicateurs : réel vs cible, norme sourcée */}
      <rect x="14" y="56" width="162" height="98" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 35%, transparent)" strokeWidth="0.8" rx="3"/>
      <text x="22" y="68" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill={COPPER} letterSpacing="0.08em" fontWeight="500">INDICATEURS · TAUX D'ATTEINTE</text>
      {bars.map((b, i) => {
        const y = 76 + i * 18;
        return (
          <g key={b.label}>
            <text x="22" y={y + 7} fontFamily="var(--sp-font-mono)" fontSize="5"
              fill="color-mix(in srgb, var(--sp-sur-sombre) 55%, transparent)">{b.label}</text>
            <rect x="54" y={y} width="100" height="8" fill="color-mix(in srgb, var(--sp-sur-sombre) 8%, transparent)" rx="1.5"/>
            <rect x="54" y={y} width={100 * b.v} height="8" rx="1.5"
              fill={b.ok ? "color-mix(in srgb, var(--sp-or-jalon) 55%, transparent)" : "color-mix(in srgb, var(--sp-or-jalon) 25%, transparent)"}/>
            <line x1="124" y1={y - 2} x2="124" y2={y + 10} stroke="color-mix(in srgb, var(--sp-sur-sombre) 45%, transparent)" strokeWidth="0.7" strokeDasharray="1.5,1.5"/>
            <text x="160" y={y + 7} fontFamily="var(--sp-font-mono)" fontSize="5"
              fill="color-mix(in srgb, var(--sp-sur-sombre) 60%, transparent)">{Math.round(b.v * 100)}%</text>
          </g>
        );
      })}
      <text x="124" y="150" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="4.4"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 40%, transparent)">norme sourcée</text>
      {/* Panneau projet : jalons et IPC */}
      <rect x="184" y="56" width="82" height="98" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 35%, transparent)" strokeWidth="0.8" rx="3"/>
      <text x="192" y="68" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill={COPPER} letterSpacing="0.08em" fontWeight="500">PROJET · JALONS</text>
      {[1, 1, 1, 0, 0].map((d, i) => (
        <g key={i}>
          <rect x="192" y={76 + i * 11} width="7" height="7" rx="1.5"
            fill={d ? "color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)" : "transparent"}
            stroke="color-mix(in srgb, var(--sp-or-jalon) 55%, transparent)" strokeWidth="0.7"/>
          <rect x="204" y={78 + i * 11} width={d ? 46 : 34} height="3.5" rx="1"
            fill={d ? "color-mix(in srgb, var(--sp-sur-sombre) 28%, transparent)" : "color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)"}/>
        </g>
      ))}
      <text x="192" y="141" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 55%, transparent)">Avancement</text>
      <text x="258" y="141" textAnchor="end" fontFamily="var(--sp-font-mono)" fontSize="6" fontWeight="700" fill={GOLD}>60 %</text>
      <text x="192" y="150" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 55%, transparent)">IPC</text>
      <text x="258" y="150" textAnchor="end" fontFamily="var(--sp-font-mono)" fontSize="6" fontWeight="700" fill={GOLD}>0,80</text>
      <text x="140" y="170" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 35%, transparent)" letterSpacing="0.06em">CALCULÉ, JAMAIS SAISI · NEXT.JS · POSTGRESQL · RLS · 735 TESTS</text>
    </svg>
  );
}

function IbfVisual() {
  return (
    <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "320px", height: "auto", opacity: 0.8 }}>
      <g fill="none" stroke="color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)" strokeWidth="1">
        <rect x="20" y="20" width="120" height="70" rx="2"/>
        <rect x="180" y="20" width="120" height="70" rx="2"/>
        <rect x="100" y="110" width="120" height="50" rx="2"/>
        <line x1="80" y1="55" x2="100" y2="110"/>
        <line x1="240" y1="55" x2="220" y2="110"/>
      </g>
      <rect x="22" y="22" width="116" height="6" fill="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" rx="1"/>
      <rect x="22" y="33" width="80" height="4" fill="color-mix(in srgb, var(--sp-sur-sombre) 20%, transparent)" rx="1"/>
      <rect x="22" y="41" width="90" height="4" fill="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" rx="1"/>
      <rect x="22" y="49" width="70" height="4" fill="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" rx="1"/>
      <rect x="182" y="22" width="116" height="6" fill="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" rx="1"/>
      <rect x="182" y="33" width="85" height="4" fill="color-mix(in srgb, var(--sp-sur-sombre) 20%, transparent)" rx="1"/>
      <rect x="182" y="41" width="75" height="4" fill="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" rx="1"/>
      <text x="80" y="73" textAnchor="middle" fill="color-mix(in srgb, var(--sp-or-jalon) 90%, transparent)" fontFamily="var(--sp-font-mono)" fontSize="8">Plateforme 1</text>
      <text x="240" y="73" textAnchor="middle" fill="color-mix(in srgb, var(--sp-or-jalon) 90%, transparent)" fontFamily="var(--sp-font-mono)" fontSize="8">Plateforme 2</text>
      <text x="160" y="140" textAnchor="middle" fill="color-mix(in srgb, var(--sp-or-jalon) 90%, transparent)" fontFamily="var(--sp-font-mono)" fontSize="8">Reporting UE · CAD-OCDE</text>
      <circle cx="160" cy="90" r="8" fill="color-mix(in srgb, var(--sp-or-jalon) 30%, transparent)" stroke="color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)" strokeWidth="1"/>
      <text x="160" y="94" textAnchor="middle" fill={CREAM} fontFamily="var(--sp-font-mono)" fontSize="7">IBF</text>
    </svg>
  );
}

function GovVisual() {
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      {/* Star MVP */}
      <text x="268" y="18" textAnchor="end" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill={GOLD} fontWeight="500">★ MVP</text>
      {/* Band 1 — Portail public */}
      <rect x="12" y="24" width="230" height="40" fill="color-mix(in srgb, var(--sp-sur-sombre) 6%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 45%, transparent)" strokeWidth="0.8" rx="3"/>
      <text x="20" y="36" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill="color-mix(in srgb, var(--sp-or-jalon) 80%, transparent)" fontWeight="500" letterSpacing="0.06em">PORTAIL PUBLIC</text>
      {/* Circle ◯ empty */}
      <circle cx="256" cy="44" r="8" fill="none" stroke={COPPER} strokeWidth="1.5"/>
      <rect x="20" y="39" width="56" height="14" fill="color-mix(in srgb, var(--sp-sur-sombre) 7%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.5" rx="2"/>
      <rect x="82" y="39" width="56" height="14" fill="color-mix(in srgb, var(--sp-sur-sombre) 7%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.5" rx="2"/>
      <rect x="144" y="39" width="56" height="14" fill="color-mix(in srgb, var(--sp-sur-sombre) 7%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.5" rx="2"/>
      {/* Band 2 — Espace authentifié */}
      <rect x="12" y="72" width="230" height="64" fill="color-mix(in srgb, var(--sp-or-jalon) 10%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)" strokeWidth="0.8" rx="3"/>
      <text x="20" y="84" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill="color-mix(in srgb, var(--sp-or-jalon) 80%, transparent)" fontWeight="500" letterSpacing="0.05em">ESPACE AUTHENTIFIÉ</text>
      {/* Circle ◑ half filled */}
      <circle cx="256" cy="104" r="8" fill="none" stroke={COPPER} strokeWidth="1.5"/>
      <path d="M256 96 A8 8 0 0 1 256 112 Z" fill={COPPER}/>
      {/* Role nodes */}
      <circle cx="52" cy="104" r="9" fill="color-mix(in srgb, var(--sp-or-jalon) 45%, transparent)" stroke="color-mix(in srgb, var(--sp-or-jalon) 85%, transparent)" strokeWidth="1"/>
      <text x="52" y="107" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={CREAM}>ADM</text>
      <circle cx="130" cy="104" r="9" fill="color-mix(in srgb, var(--sp-or-jalon) 25%, transparent)" stroke="color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)" strokeWidth="1"/>
      <text x="130" y="107" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={CREAM}>ÉDI</text>
      <circle cx="208" cy="104" r="9" fill="color-mix(in srgb, var(--sp-or-jalon) 12%, transparent)" stroke="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" strokeWidth="1"/>
      <text x="208" y="107" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={CREAM}>LEC</text>
      <line x1="61" y1="104" x2="121" y2="104" stroke="color-mix(in srgb, var(--sp-or-jalon) 35%, transparent)" strokeWidth="0.7" strokeDasharray="3,2"/>
      <line x1="139" y1="104" x2="199" y2="104" stroke="color-mix(in srgb, var(--sp-or-jalon) 28%, transparent)" strokeWidth="0.7" strokeDasharray="3,2"/>
      <rect x="20" y="122" width="204" height="5" fill="color-mix(in srgb, var(--sp-sur-sombre) 8%, transparent)" rx="2.5"/>
      <rect x="20" y="122" width="153" height="5" fill="color-mix(in srgb, var(--sp-or-jalon) 50%, transparent)" rx="2.5"/>
      <text x="180" y="129" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill="color-mix(in srgb, var(--sp-or-jalon) 70%, transparent)">75 %</text>
      {/* Band 3 — Référentiel & audit */}
      <rect x="12" y="144" width="230" height="28" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 30%, transparent)" strokeWidth="0.8" rx="3"/>
      {/* Circle ◉ filled */}
      <circle cx="256" cy="158" r="8" fill={COPPER} opacity="0.85"/>
      <circle cx="256" cy="158" r="3.5" fill={CREAM} opacity="0.35"/>
      <text x="20" y="155" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill="color-mix(in srgb, var(--sp-or-jalon) 60%, transparent)" fontWeight="500" letterSpacing="0.05em">RÉFÉRENTIEL &amp; AUDIT</text>
      <line x1="20" y1="162" x2="80" y2="162" stroke="color-mix(in srgb, var(--sp-or-jalon) 28%, transparent)" strokeWidth="1"/>
      <line x1="86" y1="162" x2="146" y2="162" stroke="color-mix(in srgb, var(--sp-or-jalon) 18%, transparent)" strokeWidth="1"/>
      <line x1="152" y1="162" x2="212" y2="162" stroke="color-mix(in srgb, var(--sp-or-jalon) 10%, transparent)" strokeWidth="1"/>
    </svg>
  );
}

const CAP_BLUR = "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABwBQCdASoUACsAPzmMulavKSUjsBVYAeAnCWQAwoALPFugS0KUzgCrL9BEJpJih+YITZd4AP7kBSD72FM6jIhLH/eaadxHnyVXH6KWk744CuYm3/n7LXXxWPvpPLHq+2unkJ17C43emBx1RVaVqiDRyeheCzFVtwc6JGAW+wstKqbg/7AKw2/gNsQrnC7c1aBwgAAA=";

function CapVisual({ alt }: { alt?: string }) {
  const phoneStyle: React.CSSProperties = {
    borderRadius: "var(--sp-radius-card)",
    objectFit: "contain",
  };
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "14px" }}>
      <div className="cap-fan-left" style={{ position: "absolute", zIndex: 10, transform: "translateX(-58px) rotate(-10deg) scale(0.91)", transformOrigin: "bottom center", opacity: 0.93 }}>
        <Image src="/images/cap-citoyen/02-progression-600.webp" alt="Cap Citoyen · suivi de progression"
          width={76} height={164} sizes="76px"
          style={{ ...phoneStyle, boxShadow: "0 8px 24px color-mix(in srgb, var(--sp-bleu-nuit) 36%, transparent)" }}
          placeholder="blur" blurDataURL={CAP_BLUR}/>
      </div>
      <div style={{ position: "relative", zIndex: 20, flexShrink: 0 }}>
        <Image src="/images/cap-citoyen/01-accueil-600.webp" alt={alt ?? "Cap Citoyen · écran d'accueil"}
          width={84} height={182} sizes="84px"
          style={{ ...phoneStyle, boxShadow: "0 12px 36px color-mix(in srgb, var(--sp-bleu-nuit) 44%, transparent)" }}
          placeholder="blur" blurDataURL={CAP_BLUR}/>
      </div>
      <div className="cap-fan-right" style={{ position: "absolute", zIndex: 10, transform: "translateX(58px) rotate(10deg) scale(0.91)", transformOrigin: "bottom center", opacity: 0.93 }}>
        <Image src="/images/cap-citoyen/05-thematiques-600.webp" alt="Cap Citoyen · thématiques visuelles"
          width={76} height={164} sizes="76px"
          style={{ ...phoneStyle, boxShadow: "0 8px 24px color-mix(in srgb, var(--sp-bleu-nuit) 36%, transparent)" }}
          placeholder="blur" blurDataURL={CAP_BLUR}/>
      </div>
      <style>{`
        @media (max-width: 767px) { .cap-fan-left, .cap-fan-right { display: none !important; } }
        @media (min-width: 768px) and (max-width: 1023px) { .cap-fan-left { display: none !important; } }
      `}</style>
    </div>
  );
}

function OperationsVisual() {
  const cell: React.CSSProperties = {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 8px",
    border: "0.8px solid color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)",
    borderRadius: "var(--sp-radius)",
    background: "color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)",
  };
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      {/* 2×2 grid */}
      {/* Cell 1 — Portefeuille (top-left) */}
      <rect x="14" y="14" width="116" height="70" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" strokeWidth="0.8" rx="3"/>
      {/* Grid icon */}
      <g stroke={C_SOFT} strokeWidth="0.8" fill="none">
        <rect x="38" y="28" width="12" height="12" rx="1"/>
        <rect x="54" y="28" width="12" height="12" rx="1"/>
        <rect x="70" y="28" width="12" height="12" rx="1"/>
        <rect x="38" y="44" width="12" height="12" rx="1"/>
        <rect x="54" y="44" width="12" height="12" rx="1"/>
        <rect x="70" y="44" width="12" height="12" rx="1"/>
      </g>
      <text x="72" y="72" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill={C_SOFT} fontWeight="500" letterSpacing="0.08em">PORTEFEUILLE</text>
      {/* Cell 2 — Planning (top-right) */}
      <rect x="150" y="14" width="116" height="70" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" strokeWidth="0.8" rx="3"/>
      {/* Calendar icon */}
      <rect x="188" y="26" width="40" height="36" rx="2" fill="none" stroke={C_SOFT} strokeWidth="0.8"/>
      <line x1="188" y1="33" x2="228" y2="33" stroke={C_SOFT} strokeWidth="0.6"/>
      <line x1="196" y1="23" x2="196" y2="30" stroke={C_SOFT} strokeWidth="1"/>
      <line x1="220" y1="23" x2="220" y2="30" stroke={C_SOFT} strokeWidth="1"/>
      {[0,1,2,3,4].map((c) => (
        <rect key={c} x={192 + c * 7} y={37} width="5" height="5" fill="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" rx="0.5"/>
      ))}
      {[0,1,2].map((c) => (
        <rect key={c} x={192 + c * 7} y={46} width="5" height="5" fill="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" rx="0.5"/>
      ))}
      <text x="208" y="72" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill={C_SOFT} fontWeight="500" letterSpacing="0.08em">PLANNING</text>
      {/* Cell 3 — Géolocalisation (bottom-left) */}
      <rect x="14" y="96" width="116" height="70" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" strokeWidth="0.8" rx="3"/>
      {/* Map pin icon */}
      <circle cx="72" cy="122" r="10" fill="none" stroke={C_SOFT} strokeWidth="0.8"/>
      <circle cx="72" cy="120" r="4" fill="color-mix(in srgb, var(--sp-or-jalon) 50%, transparent)"/>
      <path d="M67 128 Q72 138 77 128" fill="color-mix(in srgb, var(--sp-or-jalon) 30%, transparent)" stroke={C_SOFT} strokeWidth="0.5"/>
      <line x1="50" y1="134" x2="94" y2="134" stroke="color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)" strokeWidth="0.5" strokeDasharray="2,2"/>
      <text x="72" y="155" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill={C_SOFT} fontWeight="500" letterSpacing="0.05em">GÉOLOCALISATION</text>
      {/* Cell 4 — Facturation (bottom-right) */}
      <rect x="150" y="96" width="116" height="70" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)" stroke="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" strokeWidth="0.8" rx="3"/>
      {/* Invoice icon */}
      <rect x="190" y="108" width="36" height="44" rx="2" fill="none" stroke={C_SOFT} strokeWidth="0.8"/>
      <rect x="194" y="116" width="24" height="3" fill="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" rx="1"/>
      <rect x="194" y="122" width="20" height="2" fill="color-mix(in srgb, var(--sp-sur-sombre) 20%, transparent)" rx="1"/>
      <rect x="194" y="127" width="22" height="2" fill="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" rx="1"/>
      <rect x="194" y="136" width="28" height="8" fill="color-mix(in srgb, var(--sp-or-jalon) 25%, transparent)" stroke="color-mix(in srgb, var(--sp-or-jalon) 50%, transparent)" strokeWidth="0.5" rx="1"/>
      <text x="208" y="143" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5" fill="color-mix(in srgb, var(--sp-sur-sombre) 55%, transparent)">TOTAL</text>
      <text x="208" y="155" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="7"
        fill={C_SOFT} fontWeight="500" letterSpacing="0.05em">FACTURATION</text>
      {/* Centre hub — copper circle with gold star */}
      <circle cx="140" cy="131" r="16" fill="var(--sp-bleu-nuit)" stroke={COPPER} strokeWidth="1.2"/>
      <circle cx="140" cy="131" r="12" fill="color-mix(in srgb, var(--sp-or-jalon) 20%, transparent)"/>
      <text x="140" y="135" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="13" fill={GOLD}>★</text>
      {/* Connector lines */}
      <line x1="130" y1="131" x2="126" y2="131" stroke="color-mix(in srgb, var(--sp-or-jalon) 30%, transparent)" strokeWidth="0.6"/>
      <line x1="150" y1="131" x2="154" y2="131" stroke="color-mix(in srgb, var(--sp-or-jalon) 30%, transparent)" strokeWidth="0.6"/>
      <line x1="140" y1="119" x2="140" y2="116" stroke="color-mix(in srgb, var(--sp-or-jalon) 30%, transparent)" strokeWidth="0.6"/>
    </svg>
  );
}

function CevelabVisual() {
  const jobs = [
    { y: 28, score: "95%", barW: 58, active: true },
    { y: 58, score: "87%", barW: 46, active: false },
    { y: 88, score: "71%", barW: 34, active: false },
  ];
  return (
    <svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "300px", height: "auto", opacity: 0.85 }}>
      {/* Title */}
      <text x="150" y="14" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={COPPER} fontWeight="500" letterSpacing="0.09em">CAREER SUITE · IA ENCADRÉE</text>
      <line x1="16" y1="20" x2="284" y2="20" stroke={C_SOFT} strokeWidth="0.8"/>
      {/* CV Panel */}
      <rect x="16" y="28" width="88" height="110" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 20%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="60" y="40" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6"
        fill={C_SOFT} letterSpacing="0.07em" fontWeight="500">CV OPTIMISÉ</text>
      <rect x="24" y="46" width="72" height="4" fill="color-mix(in srgb, var(--sp-sur-sombre) 28%, transparent)" rx="1"/>
      <rect x="24" y="54" width="56" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 14%, transparent)" rx="1"/>
      <rect x="24" y="61" width="64" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)" rx="1"/>
      <rect x="24" y="68" width="48" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)" rx="1"/>
      <text x="24" y="82" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 40%, transparent)">Score ATS</text>
      <rect x="24" y="86" width="72" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 8%, transparent)" rx="1"/>
      <rect x="24" y="86" width="66" height="3" fill={COPPER} rx="1"/>
      <text x="52" y="112" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="22"
        fill={CREAM} fontWeight="300">92</text>
      <text x="70" y="112" fontFamily="var(--sp-font-mono)" fontSize="7" fill={C_SOFT}>/100</text>
      <text x="60" y="126" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)">Formulaire · Vocal</text>
      <text x="60" y="133" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)">Import · Coach IA</text>
      {/* AI matching circle */}
      <circle cx="148" cy="80" r="16" fill="color-mix(in srgb, var(--sp-or-jalon) 9%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)" strokeWidth="1"/>
      <text x="148" y="77" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 50%, transparent)" letterSpacing="0.05em">IA</text>
      <text x="148" y="86" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 50%, transparent)">match</text>
      <line x1="104" y1="80" x2="132" y2="80" stroke={C_SOFT} strokeWidth="0.8"/>
      <line x1="164" y1="80" x2="196" y2="80" stroke={C_SOFT} strokeWidth="0.8"/>
      {/* Job match cards */}
      {jobs.map(({ y, score, barW, active }) => (
        <g key={y}>
          <rect x="196" y={y} width="88" height="24"
            fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
            stroke={active ? "color-mix(in srgb, var(--sp-or-jalon) 50%, transparent)" : "color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)"}
            strokeWidth="0.6" rx="2"/>
          <rect x="202" y={y + 7} width={barW} height="3"
            fill="color-mix(in srgb, var(--sp-sur-sombre) 18%, transparent)" rx="1"/>
          <rect x="202" y={y + 14} width={barW - 12} height="2.5"
            fill="color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)" rx="1"/>
          <text x="278" y={y + 16} textAnchor="end" fontFamily="var(--sp-font-mono)"
            fontSize="6" fill={active ? COPPER : "color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)"}>{score}</text>
        </g>
      ))}
      <text x="240" y="128" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 35%, transparent)">850K+ offres · 30 pays</text>
      {/* Bottom */}
      <line x1="16" y1="148" x2="284" y2="148" stroke="color-mix(in srgb, var(--sp-or-jalon) 20%, transparent)" strokeWidth="0.7"/>
      <text x="150" y="162" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5.5"
        fill={COPPER} opacity="0.65" letterSpacing="0.06em">FRANCE · BÉNIN · CDI · SN · TG · CM</text>
      <text x="150" y="174" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)">Orange Money · MTN · Wave · Stripe</text>
    </svg>
  );
}

function DeterminesVisual() {
  const roles = ["MEMBRE", "DISCIPLE", "PÔLE"];
  const pins = [[52, 118], [68, 132], [84, 122], [60, 146], [92, 142], [76, 110]];
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      <text x="140" y="14" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={COPPER} fontWeight="500" letterSpacing="0.09em">VIE COMMUNAUTAIRE · FR / EN</text>
      <line x1="16" y1="20" x2="264" y2="20" stroke={C_SOFT} strokeWidth="0.8"/>
      {/* Membres et rôles */}
      <rect x="16" y="28" width="118" height="66" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="24" y="40" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={C_SOFT} letterSpacing="0.08em" fontWeight="500">MEMBRES · VALIDATION</text>
      {roles.map((r, i) => (
        <g key={r}>
          <circle cx="30" cy={54 + i * 14} r="4" fill="color-mix(in srgb, var(--sp-sur-sombre) 25%, transparent)"/>
          <rect x="38" y={51 + i * 14} width={34 + i * 6} height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)" rx="1"/>
          <rect x="38" y={56 + i * 14} width="24" height="2.5" fill="color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)" rx="1"/>
          <rect x="96" y={50 + i * 14} width="30" height="8" fill={i === 0 ? "color-mix(in srgb, var(--sp-or-jalon) 25%, transparent)" : "color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)"} rx="4"/>
          <text x="111" y={56 + i * 14} textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="4.5" fill={i === 0 ? COPPER : "color-mix(in srgb, var(--sp-sur-sombre) 60%, transparent)"} fontWeight="500">{r}</text>
        </g>
      ))}
      {/* Cartographie */}
      <rect x="16" y="102" width="118" height="66" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="24" y="114" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={C_SOFT} letterSpacing="0.08em" fontWeight="500">CARTOGRAPHIE</text>
      <path d="M24 150 Q50 120 80 140 T128 128" fill="none" stroke="color-mix(in srgb, var(--sp-sur-sombre) 14%, transparent)" strokeWidth="0.8" strokeDasharray="2,2"/>
      {pins.map(([x, y], i) => (<g key={i}><circle cx={x} cy={y} r="5" fill="color-mix(in srgb, var(--sp-or-jalon) 18%, transparent)"/><circle cx={x} cy={y} r="2" fill={i === 2 ? GOLD : COPPER}/></g>))}
      {/* Agenda et rendez-vous */}
      <rect x="142" y="28" width="122" height="140" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="150" y="40" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={C_SOFT} letterSpacing="0.08em" fontWeight="500">AGENDA · RENDEZ-VOUS</text>
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <g key={r}>
          <rect x="150" y={48 + r * 19} width="106" height="14" fill="color-mix(in srgb, var(--sp-sur-sombre) 6%, transparent)" rx="2"/>
          <rect x="150" y={48 + r * 19} width="3" height="14" fill={r % 3 === 0 ? COPPER : r % 3 === 1 ? "color-mix(in srgb, var(--sp-or-jalon) 45%, transparent)" : "color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)"} rx="1"/>
          <rect x="158" y={52 + r * 19} width={40 + (r % 2) * 16} height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)" rx="1"/>
          <rect x="158" y={57 + r * 19} width="28" height="2.5" fill="color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)" rx="1"/>
        </g>
      ))}
      <text x="140" y="177" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 35%, transparent)" letterSpacing="0.06em">NEXT.JS · SUPABASE · RLS · 7 RÔLES</text>
    </svg>
  );
}

function AktoVisual() {
  const wave = [6, 12, 20, 14, 26, 18, 30, 22, 16, 28, 20, 12, 24, 16, 10, 18, 26, 14, 8, 12];
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      <text x="140" y="14" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6.5"
        fill={COPPER} fontWeight="500" letterSpacing="0.09em">ŒUVRE · CATALOGUE · ACADÉMIE</text>
      <line x1="16" y1="20" x2="264" y2="20" stroke={C_SOFT} strokeWidth="0.8"/>
      {/* Lecteur */}
      <rect x="16" y="28" width="248" height="52" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 35%, transparent)" strokeWidth="0.8" rx="2"/>
      <circle cx="40" cy="54" r="12" fill="color-mix(in srgb, var(--sp-or-jalon) 20%, transparent)" stroke={COPPER} strokeWidth="1"/>
      <path d="M36 48 L46 54 L36 60 Z" fill={CREAM}/>
      {wave.map((h, i) => (<rect key={i} x={62 + i * 9} y={54 - h / 2} width="4" height={h} fill={i < 11 ? COPPER : "color-mix(in srgb, var(--sp-sur-sombre) 25%, transparent)"} rx="1"/>))}
      <text x="248" y="57" textAnchor="end" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill="color-mix(in srgb, var(--sp-sur-sombre) 55%, transparent)">03:48</text>
      <text x="62" y="74" fontFamily="var(--sp-font-mono)" fontSize="5" fill={C_SOFT} letterSpacing="0.08em">EMBED · SOURCE VÉRIFIÉE</text>
      {/* Catalogue */}
      <rect x="16" y="88" width="150" height="80" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="24" y="100" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={C_SOFT} letterSpacing="0.08em" fontWeight="500">ŒUVRES · DISTINCTIONS</text>
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x="24" y={107 + r * 14} width="9" height="9" fill="color-mix(in srgb, var(--sp-or-jalon) 30%, transparent)" rx="1"/>
          <rect x="38" y={109 + r * 14} width={60 + (r % 2) * 20} height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)" rx="1"/>
          <rect x="38" y={114 + r * 14} width="34" height="2.5" fill="color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)" rx="1"/>
          <text x="156" y={115 + r * 14} textAnchor="end" fontFamily="var(--sp-font-mono)" fontSize="5" fill={r === 0 ? GOLD : "color-mix(in srgb, var(--sp-sur-sombre) 45%, transparent)"}>{r === 0 ? "★" : "FR · EN"}</text>
        </g>
      ))}
      {/* Agenda et presse */}
      <rect x="174" y="88" width="90" height="80" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.8" rx="2"/>
      <text x="182" y="100" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={C_SOFT} letterSpacing="0.08em" fontWeight="500">AGENDA · PRESSE</text>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="182" y={107 + r * 19} width="18" height="14" fill="color-mix(in srgb, var(--sp-or-jalon) 22%, transparent)" rx="2"/>
          <text x="191" y={117 + r * 19} textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6" fill={COPPER} fontWeight="500">{["12", "26", "04"][r]}</text>
          <rect x="205" y={109 + r * 19} width="50" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)" rx="1"/>
          <rect x="205" y={115 + r * 19} width="36" height="2.5" fill="color-mix(in srgb, var(--sp-sur-sombre) 12%, transparent)" rx="1"/>
        </g>
      ))}
      <text x="140" y="177" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 35%, transparent)" letterSpacing="0.06em">NEXT.JS · SUPABASE · RLS · 287 TESTS · FR / EN</text>
    </svg>
  );
}

function DataStudioVisual() {
  const nav = ["ACCUEIL", "DONNÉES", "ANALYSES", "AUDIT CMR", "FICHE PAYS", "QUALITÉ"];
  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: "280px", height: "auto", opacity: 0.85 }}>
      {/* Fenêtre de bureau */}
      <rect x="14" y="12" width="252" height="152" fill="color-mix(in srgb, var(--sp-sur-sombre) 4%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 20%, transparent)" strokeWidth="0.8" rx="3"/>
      <rect x="14" y="12" width="252" height="14" fill="color-mix(in srgb, var(--sp-sur-sombre) 8%, transparent)" rx="3"/>
      {[22, 30, 38].map((cx) => (<circle key={cx} cx={cx} cy="19" r="2.2" fill="color-mix(in srgb, var(--sp-sur-sombre) 35%, transparent)"/>))}
      <text x="140" y="22" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="6"
        fill={COPPER} fontWeight="500" letterSpacing="0.09em">DATA STUDIO · V4.10 · HORS LIGNE</text>
      {/* Barre latérale */}
      <rect x="14" y="26" width="66" height="138" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"/>
      {nav.map((label, i) => (
        <g key={label}>
          {i === 3 && <rect x="18" y={34 + i * 20} width="58" height="14" fill="color-mix(in srgb, var(--sp-or-jalon) 22%, transparent)" rx="2"/>}
          <text x="24" y={43 + i * 20} fontFamily="var(--sp-font-mono)" fontSize="5.5"
            fill={i === 3 ? COPPER : C_SOFT} fontWeight="500" letterSpacing="0.06em">{label}</text>
        </g>
      ))}
      {/* Zone principale : table d'audit */}
      <text x="90" y="40" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={C_SOFT} letterSpacing="0.08em" fontWeight="500">CADRE DE MESURE DU RENDEMENT</text>
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <rect x="90" y={48 + r * 13} width="110" height="9" fill="color-mix(in srgb, var(--sp-sur-sombre) 6%, transparent)" rx="1"/>
          <rect x="94" y={51 + r * 13} width={40 + (r % 3) * 12} height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)" rx="1"/>
          <circle cx="194" cy={52.5 + r * 13} r="2.5" fill={r === 2 ? GOLD : r === 4 ? "color-mix(in srgb, var(--sp-sur-sombre) 30%, transparent)" : COPPER}/>
        </g>
      ))}
      {/* Graphique SVG embarqué */}
      <rect x="208" y="34" width="50" height="78" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-sur-sombre) 15%, transparent)" strokeWidth="0.6" rx="2"/>
      {[30, 46, 38, 58].map((h, i) => (
        <rect key={i} x={214 + i * 11} y={106 - h} width="7" height={h}
          fill={i === 3 ? COPPER : "color-mix(in srgb, var(--sp-or-jalon) 40%, transparent)"} rx="1"/>
      ))}
      {/* Fiche pays PDF */}
      <rect x="90" y="118" width="168" height="38" fill="color-mix(in srgb, var(--sp-sur-sombre) 5%, transparent)"
        stroke="color-mix(in srgb, var(--sp-or-jalon) 35%, transparent)" strokeWidth="0.7" rx="2"/>
      <text x="96" y="129" fontFamily="var(--sp-font-mono)" fontSize="5.5" fill={COPPER} fontWeight="500" letterSpacing="0.08em">FICHE PAYS · PDF</text>
      <rect x="96" y="135" width="120" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 22%, transparent)" rx="1"/>
      <rect x="96" y="142" width="90" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 14%, transparent)" rx="1"/>
      <rect x="96" y="149" width="104" height="3" fill="color-mix(in srgb, var(--sp-sur-sombre) 10%, transparent)" rx="1"/>
      <text x="140" y="174" textAnchor="middle" fontFamily="var(--sp-font-mono)" fontSize="5"
        fill="color-mix(in srgb, var(--sp-sur-sombre) 35%, transparent)" letterSpacing="0.06em">PYTHON · TKINTER · SPSS · POWER BI · AUCUN RÉSEAU</text>
    </svg>
  );
}

/* ── visual config ── */
const visualBg: Record<string, string> = {
  oif:          "var(--sp-grad-section)",
  incubation:   "var(--sp-grad-section)",
  fiches:       "var(--sp-grad-section)",
  tbs:          "var(--sp-grad-section)",
  ibf:          "var(--sp-grad-section)",
  gov:          "var(--sp-grad-section)",
  cap:          "var(--sp-grad-section)",
  operations:   "var(--sp-grad-section)",
  cevelab:      "var(--sp-grad-section)",
  determines:   "var(--sp-grad-section)",
  akto:         "var(--sp-grad-section)",
  datastudio:   "var(--sp-grad-section)",
};

const badgeColors: Record<string, string> = {
  dev:  "var(--sp-statut-dev)",
  live: "var(--sp-statut-prod)",
  done: "var(--sp-statut-livre)",
};

/* ── contact handler ── */
function handleContactRequest(projectTitle: string) {
  const message = `Bonjour Carlos,\n\nJe souhaite en savoir plus sur le projet "${projectTitle}".\n\nPouvez-vous me partager une présentation détaillée et discuter d'une éventuelle collaboration ?\n\nCordialement,`;
  sessionStorage.setItem("contactPrefill", JSON.stringify({ message, project: projectTitle }));
  const section = document.getElementById("contact");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      const ta = document.getElementById("contact-message") as HTMLTextAreaElement | null;
      if (ta) ta.focus();
    }, 800);
  }
}

/* ── component ── */
const PILL_CLASS: Record<string, string> = { dev: "dev", live: "prod", done: "livre" };
const actionSize: React.CSSProperties = { padding: "9px 16px", fontSize: "12.5px" };

export default function FlagshipCard({
  visual, badge, badgeType, hasAI, category, role, title, subtitle,
  description, specs, stack, actions, capImageAlt, index = 0,
}: Props) {
  const [hovered, setHovered] = useState(false);
  const locale = useLocale();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--sp-blanc)",
        border: "1px solid var(--sp-ligne)",
        borderRadius: "var(--sp-radius-card)",
        boxShadow: hovered ? "var(--sp-shadow-card-hover)" : "var(--sp-shadow-card)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition: "box-shadow 0.15s ease, transform 0.15s ease",
        height: "100%",
      }}
    >
      {/* Filet or au survol */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "3px",
        background: "var(--sp-or-jalon)",
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.4s",
        zIndex: 2,
      }}/>

      {/* Visual */}
      <div style={{
        height: "220px",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid var(--sp-ligne)",
        background: visualBg[visual],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        {/* Pastille de statut */}
        <div
          className={`ds-pill ${PILL_CLASS[badgeType]}`}
          style={{
            position: "absolute", top: "16px", left: "16px", zIndex: 1,
            fontFamily: "var(--sp-font-mono)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: badgeColors[badgeType], flexShrink: 0 }}/>
          {badge}
        </div>
        {/* AI badge */}
        {hasAI && (
          <div style={{ position: "absolute", top: "16px", right: "16px", zIndex: 1 }}>
            <AIBadge variant="subtle" />
          </div>
        )}
        {visual === "oif" && <OifVisual />}
        {visual === "incubation" && <IncubationVisual />}
        {visual === "fiches" && <FichesVisual />}
        {visual === "tbs" && <TbsVisual />}
        {visual === "ibf" && <IbfVisual />}
        {visual === "gov" && <GovVisual />}
        {visual === "cap" && <CapVisual alt={capImageAlt} />}
        {visual === "operations" && <OperationsVisual />}
        {visual === "cevelab" && <CevelabVisual />}
        {visual === "determines" && <DeterminesVisual />}
        {visual === "akto" && <AktoVisual />}
        {visual === "datastudio" && <DataStudioVisual />}
      </div>

      {/* Content */}
      <div style={{ padding: "28px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", gap: "12px", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--sp-font-mono)", fontSize: "10px", color: "var(--sp-or-jalon)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {category}
          </span>
          <span style={{ fontFamily: "var(--sp-font-mono)", fontSize: "10px", color: "var(--sp-texte-3)", fontWeight: 500, textAlign: "right" }}>
            {role}
          </span>
        </div>

        <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--sp-bleu-pilotage)", lineHeight: 1.25, letterSpacing: "-0.01em", marginBottom: "6px" }}>
          {title}
        </h3>
        {subtitle && (
          <p style={{ fontFamily: "var(--sp-font-mono)", fontSize: "10px", color: "var(--sp-texte-3)", marginBottom: "14px", letterSpacing: "0.02em" }}>
            {subtitle}
          </p>
        )}

        <p style={{ fontSize: "13.5px", color: "var(--sp-texte-2)", lineHeight: 1.6, marginBottom: "20px" }}>
          {description}
        </p>

        {/* Specs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", padding: "14px 0", marginBottom: "18px", borderTop: "1px solid var(--sp-ligne)", borderBottom: "1px solid var(--sp-ligne)" }}>
          {specs.map(({ label, value }) => (
            <div key={label}>
              <div style={{ fontFamily: "var(--sp-font-mono)", fontSize: "9px", color: "var(--sp-texte-3)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "3px", fontWeight: 500 }}>
                {label}
              </div>
              <div style={{ fontSize: "12px", color: "var(--sp-bleu-nuit)", fontWeight: 600 }}>
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* Stack tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "22px" }}>
          {stack.map((tag) => (
            <span key={tag} style={{ fontFamily: "var(--sp-font-mono)", fontSize: "9px", padding: "3px 9px", border: "1px solid var(--sp-ligne)", borderRadius: "var(--sp-radius-pill)", color: "var(--sp-texte-2)", fontWeight: 500 }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Actions : un principal (bleu), les autres en contour */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "auto", flexWrap: "wrap" }}>
          {actions.map((action, i) => {
            if (action.type === "contact") {
              return (
                <button key={i} onClick={() => handleContactRequest(title)} className="ds-btn ds-btn-outline" style={actionSize}>
                  {action.label}
                </button>
              );
            }
            if (action.type === "external" || action.type === "store") {
              return (
                <a key={i} href={action.href} target="_blank" rel="noopener noreferrer"
                  className={i === 0 ? "ds-btn ds-btn-blue" : "ds-btn ds-btn-outline"} style={actionSize}>
                  {action.label} ↗
                </a>
              );
            }
            if (action.type === "detail") {
              return (
                <a key={i} href={action.href ? `/${locale}${action.href}` : "#"} className="ds-btn ds-btn-outline" style={actionSize}>
                  {action.label}
                </a>
              );
            }
            return null;
          })}
        </div>
      </div>
    </motion.article>
  );
}
