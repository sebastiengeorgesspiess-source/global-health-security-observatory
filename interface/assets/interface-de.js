// Static interface labels only. Feed text remains in its original language.
(() => {
  const params = new URLSearchParams(location.search);
  if ((params.get('read') || params.get('lang')) !== 'de') return;
  document.documentElement.lang = 'de';
  const labels = {
  "01 · THREAT": "01 · Drohen",
  "01 · VERIFIED SIGNAL": "01 · SIGNAL PRÜFEN",
  "02 · EXPOSURE": "02 · EXPOSITION",
  "02 · POPULATION DEFENCE": "02 · BEvölkerungsverteidigung",
  "03 · SYSTEM CAPACITY": "03 · SYSTEMKAPAZITÄT",
  "03 · VULNERABILITY": "03 · ANFÄLLIGKEIT",
  "04 · CAPACITY": "04 · KAPAZITÄT",
  "04 · ENVIRONMENT": "04 · UMWELT",
  "05 · CONFIDENCE": "05 · VERTRAUEN",
  "05 · CONNECTIVITY": "05 · VERBINDUNG",
  "ARCHIVED RELEASE 3.1 ↓": "ARCHIVIERTE FREIGABE 3.1 ↓",
  "Air quality & climate": "Luftqualität und Klima",
  "COUNTRY CSV ↓": "LÄNDER ALS CSV ↓",
  "COUNTRY JSON ↓": "LAND ALS JSON ↓",
  "COUNTRY PROFILES": "LÄNDERPROFILE",
  "CURRENT CHANGES ↓": "AKTUELLE ÄNDERUNGEN ↓",
  "Can people afford care?": "Können sich Menschen Pflege leisten?",
  "Children aged 12–23 months who received a measles-containing vaccine. Latest available year shown for each country.": "Kinder im Alter von 12 bis 23 Monaten, die einen Masern-Impfstoff erhalten haben. Neuestes verfügbares Jahr für jedes Land gezeigt.",
  "Countries enrolled in GLASS": "Länder, die an GLASS teilnehmen",
  "Coverage": "Abdeckung",
  "Current WHO financial-protection data and definition ↗": "Aktuelle WHO-Daten und Definition zum Finanzschutz В",
  "DATA COMPLETENESS": "VOLLSTÄNDIGE DATEN",
  "DATA SOURCES": "DATENQUELLEN",
  "Data licences and reuse conditions": "Lizenzen und Nutzungsbedingungen",
  "Doctors, beds & sanitation": "Ärztliche Versorgung und Krankenhausbetten",
  "EVIDENCE JSON ↓": "NACHWEISE ALS JSON ↓",
  "EXPORT JSON": "JSON HERUNTERLADEN",
  "Environment & mobility": "Umwelt & Mobilität",
  "Evidence": "Datengrundlage",
  "Evidence base": "Nachweisgrundlage",
  "Evidence coverage": "Nachweisabdeckung",
  "Future heat:": "Zukünftige Wärme:",
  "Global": "Weltweit",
  "Global Pathogen &": "Erreger und",
  "HOW TO READ THE EVIDENCE": "DATEN RICHTIG EINORDNEN",
  "Health terms and what the numbers mean": "Gesundheitsbegriffe und was die Zahlen bedeuten",
  "How resilient is global health security?": "Wie widerstandsfähig ist die globale Gesundheitssicherheit?",
  "How the health indicators fit together": "Wie die Gesundheitsindikatoren zusammenpassen",
  "Incidence:": "Inzidenz:",
  "LATEST WHO NOTICES": "ZEITWER BEZUG",
  "Latest WHO outbreak updates": "Aktuelle Ausbruchsmeldungen der WHO",
  "Limits:": "Grenzwerte:",
  "MAP LAYER": "KARTENEBENE",
  "MEASLES VACCINATION COVERAGE · %": "MASSELNUMMER IMPFUNG · %",
  "MEDIAN DTP3 COVERAGE": "DTP3-VERWENDUNG MEDIENS",
  "MEDIAN MEASLES COVERAGE": "AUSWERTUNG VON MASSNAHMEN DER MITTEL",
  "METHODS · EVIDENCE · RELEASE": "METHODIK · DATENGRUNDLAGE · VERSION",
  "Measles coverage:": "Masernabdeckung:",
  "Missing data:": "Fehlende Daten:",
  "NEWEST REFERENCE": "NEUESTE REFERENZ",
  "OFFICIAL NOTICES": "AMTLICHE BEKANNTMACHUNGEN",
  "Observed + scenario-conditioned": "Messwerte und Szenarien",
  "Official reported observations": "Behördliche Meldungen",
  "One Health:": "Eine Gesundheit:",
  "PATHOGEN SIGNAL": "PATHOGENSIGNAL",
  "POPULATION DEFENCE": "VERTEIDIGUNG DER BEvölkerung",
  "Physical climate evidence →": "Physikalische Klimabeweise",
  "Protection & care": "Schutz und Pflege",
  "RECENT WHO OUTBREAK NOTICES": "JÜNGIGE BEKANNTMACHUNGEN",
  "RESISTANCE TO MEDICINES · WHO GLASS": "RESISTENZEN GEGEN ANTIMIKROBIELLE MITTEL · WHO GLASS",
  "Reported in 2023": "Berichten im Jahr 2023",
  "Reported or estimated:": "Gemeldet oder geschätzt:",
  "SELECTED COUNTRY": "AUSGEWÄHLTES LAND",
  "SYNCING SOURCES": "SYNCINGQUELLEN",
  "SYSTEM CAPACITY": "SYSTEMKAPAZITÄT",
  "Source available": "Quelle erreichbar",
  "Urbanisation & arrivals": "Urbanisierung & Ankünfte",
  "Vaccination & access to care": "Impfungen und Zugang zur Versorgung",
  "Verified signals": "Überprüfte Signale",
  "WHAT IS NOT INCLUDED": "WAS NICHT ERFASST WIRD",
  "WHO AMR portal ↗": "WHO AMR Portal",
  "WHO DON · WORLD BANK API": "WHO DON · WELTBANK-API",
  "WHO DON:": "WER hat",
  "WHO outbreak notices": "WHO-Ausbruchsmeldungen",
  "● SOURCE-BASED DATA": "● QUELLENBASIERTE DATEN"
};
  const selector = 'h1,h2,h3,h4,summary,button,label,legend,th,figcaption,dt,nav a,.ss-trustbar span,.ss-trustbar b';
  document.querySelectorAll(selector).forEach(el => {
    if (el.closest('[translate=no],#feed,svg,code,pre')) return;
    for (const node of el.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const key = node.data.trim();
      if (Object.hasOwn(labels, key)) node.data = node.data.replace(key, () => labels[key]);
    }
  });
})();
