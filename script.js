// =======================
// DATABASE MAKANAN GLOBAL
// =======================

// AUTO-GENERATED from KATALOG KALORI 1_Digital Version PDF
// Catatan: hanya ada energi, protein, lemak, karbo, gula, serat, takaran_saji.
// Untuk vitamin C, kalsium, besi kita anggap 0 (default) di bagian tracking.
/* ============================================================
  FOOD_DB FINAL — Gizalyze
  Semua kategori lengkap
  Format konsisten untuk backend + UI tracking gizi
=============================================================== */

const FOOD_DB = {

  /* ============================================================
     KATEGORI 1 — BUAH-BUAHAN
  ============================================================ */
  "APEL": { energi: 52, karbo: 13.81, gula: 10.39, serat: 2.4, protein: 0.26, lemak: 0.17, takaran_saji: "100g" },
  "MANGGA": { energi: 60, karbo: 14.98, gula: 13.66, serat: 1.6, protein: 0.82, lemak: 0.38, takaran_saji: "100g" },
  "PIR": { energi: 57, karbo: 15.23, gula: 9.75, serat: 3.1, protein: 0.36, lemak: 0.14, takaran_saji: "100g" },
  "PISANG": { energi: 89, karbo: 22.84, gula: 12.23, serat: 2.6, protein: 1.09, lemak: 0.33, takaran_saji: "100g" },
  "JERUK": { energi: 46, karbo: 11.54, gula: 9.14, serat: 2.4, protein: 0.7, lemak: 0.21, takaran_saji: "100g" },
  "SEMANGKA": { energi: 30, karbo: 7.55, gula: 6.2, serat: 0.4, protein: 0.61, lemak: 0.15, takaran_saji: "100g" },

  "STRAWBERRY": { energi: 32, karbo: 7.68, gula: 4.89, serat: 2, protein: 0.67, lemak: 0.3, takaran_saji: "100g" },
  "NANAS": { energi: 50, karbo: 13.12, gula: 9.85, serat: 1.4, protein: 0.54, lemak: 0.12, takaran_saji: "100g" },
  "ANGGUR": { energi: 67, karbo: 17.15, gula: 16.25, serat: 0.9, protein: 0.63, lemak: 0.35, takaran_saji: "100g" },
  "PEPAYA": { energi: 43, karbo: 10.82, gula: 7.82, serat: 1.7, protein: 0.47, lemak: 0.26, takaran_saji: "100g" },
  "BUAH NAGA": { energi: 49, karbo: 10.6, gula: 6.6, serat: 2.7, protein: 1.39, lemak: 0.1, takaran_saji: "100g" },
  "DURIAN": { energi: 147, karbo: 27.09, gula: 21.1, serat: 3.8, protein: 1.47, lemak: 5.33, takaran_saji: "100g" },

  "BLUEBERRY": { energi: 57, karbo: 14.49, gula: 9.96, serat: 2.4, protein: 0.74, lemak: 0.33, takaran_saji: "100g" },
  "KIWI": { energi: 61, karbo: 14.66, gula: 8.99, serat: 3, protein: 1.14, lemak: 0.52, takaran_saji: "100g" },
  "RAMBUTAN": { energi: 82, karbo: 20.87, gula: 13.90, serat: 0.9, protein: 0.65, lemak: 0.21, takaran_saji: "100g" },
  "LENGKENG": { energi: 60, karbo: 15.14, gula: 10.66, serat: 1, protein: 1.31, lemak: 0.1, takaran_saji: "100g" },
  "NANGKA": { energi: 95, karbo: 23.25, gula: 19.08, serat: 1.5, protein: 1.72, lemak: 0.64, takaran_saji: "100g" },
  "ALPUKAT": { energi: 160, karbo: 8.53, gula: 0.66, serat: 6.7, protein: 2, lemak: 14.66, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 2 — SAYUR-SAYURAN
  ============================================================ */
  "KALE": { energi: 35, karbo: 4.42, gula: 0.99, serat: 4.1, protein: 2.92, lemak: 1.49, takaran_saji: "100g" },
  "TAUGE": { energi: 30, karbo: 5.94, gula: 4.13, serat: 1.8, protein: 3.04, lemak: 0.18, takaran_saji: "100g" },
  "BAYAM": { energi: 23, karbo: 3.63, gula: 0.42, serat: 2.2, protein: 2.86, lemak: 0.39, takaran_saji: "100g" },
  "WORTEL": { energi: 41, karbo: 9.58, gula: 4.74, serat: 2.8, protein: 0.93, lemak: 0.24, takaran_saji: "100g" },
  "KOL": { energi: 25, karbo: 5.8, gula: 3.2, serat: 2.5, protein: 1.28, lemak: 0.1, takaran_saji: "100g" },
  "BROKOLI": { energi: 34, karbo: 6.64, gula: 1.7, serat: 2.6, protein: 2.82, lemak: 0.37, takaran_saji: "100g" },

  "TIMUN": { energi: 15, karbo: 3.63, gula: 1.67, serat: 0.5, protein: 0.65, lemak: 0.11, takaran_saji: "100g" },
  "TOMAT": { energi: 18, karbo: 4.01, gula: 2.49, serat: 0.7, protein: 0.95, lemak: 0.11, takaran_saji: "100g" },
  "KANGKUNG": { energi: 19, karbo: 3.13, gula: 0.34, serat: 2.1, protein: 2.69, lemak: 0.2, takaran_saji: "100g" },
  "SELADA": { energi: 15, karbo: 2.87, gula: 0.78, serat: 1.3, protein: 1.36, lemak: 0.15, takaran_saji: "100g" },
  "KEMBANG KOL": { energi: 25, karbo: 4.97, gula: 1.9, serat: 2, protein: 1.92, lemak: 0.28, takaran_saji: "100g" },
  "PAPRIKA": { energi: 20, karbo: 4.64, gula: 2.4, serat: 1.7, protein: 0.86, lemak: 0.17, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 3 — KACANG-KACANGAN
  ============================================================ */
  "ALMOND": { energi: 579, karbo: 21.55, gula: 4.35, serat: 12.5, protein: 21.15, lemak: 49.93, takaran_saji: "100g" },
  "PEANUT": { energi: 567, karbo: 16.13, gula: 4.72, serat: 8.5, protein: 25.8, lemak: 49.24, takaran_saji: "100g" },
  "WALNUT": { energi: 654, karbo: 13.71, gula: 2.6, serat: 6.7, protein: 15.23, lemak: 65.21, takaran_saji: "100g" },
  "CASHEW": { energi: 553, karbo: 30.19, gula: 5.9, serat: 3.3, protein: 18.22, lemak: 43.85, takaran_saji: "100g" },
  "HAZELNUT": { energi: 628, karbo: 16.7, gula: 4.34, serat: 9.7, protein: 14.95, lemak: 60.75, takaran_saji: "100g" },
  "PISTACHIO": { energi: 560, karbo: 27.17, gula: 7.66, serat: 10.6, protein: 20.16, lemak: 45.32, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 4 — SUMBER KARBO: NASI, UMBI, MIE
  ============================================================ */
  "NASI PUTIH": { energi: 130, karbo: 28.17, gula: 0.05, serat: 0.4, protein: 2.69, lemak: 0.28, takaran_saji: "matang, 100g" },
  "NASI COKLAT": { energi: 123, karbo: 25.58, gula: 0.24, serat: 1.6, protein: 2.74, lemak: 0.97, takaran_saji: "100g" },
  "KENTANG": { energi: 77, karbo: 17.49, gula: 0.82, serat: 2.1, protein: 2.05, lemak: 0.09, takaran_saji: "mentah, 100g" },
  "BAKMI": { energi: 138, karbo: 25.16, gula: 0.4, serat: 1.2, protein: 4.54, lemak: 2.07, takaran_saji: "100g" },
  "UBI": { energi: 86, karbo: 20.12, gula: 4.18, serat: 3, protein: 1.57, lemak: 0.05, takaran_saji: "100g" },
  "BIHUN": { energi: 108, karbo: 24.01, gula: 0.03, serat: 1, protein: 1.79, lemak: 0.2, takaran_saji: "100g" },

  "PASTA MENTAH": { energi: 371, karbo: 74.67, gula: 2.67, serat: 3.2, protein: 13.04, lemak: 1.51, takaran_saji: "100g" },
  "PASTA MATANG": { energi: 158, karbo: 30.86, gula: 0.56, serat: 1.8, protein: 5.8, lemak: 0.93, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 5 — SPAGHETTI & SAUS
  ============================================================ */
  "SPAGHETTI": { energi: 457, karbo: 90, gula: 3.1, serat: 3.8, protein: 15, lemak: 2.5, takaran_saji: "mentah, 125g" },
  "WHOLEMEAL": { energi: 452, karbo: 78, gula: 4, serat: 11, protein: 19, lemak: 4, takaran_saji: "125g" },
  "SPINACH FETTUCCINE": { energi: 457, karbo: 89, gula: 4, serat: 6, protein: 15, lemak: 2.5, takaran_saji: "125g" },

  "BOLOGNESE MUSHROOM": { energi: 171, karbo: 8.6, gula: 4.8, serat: 2.1, protein: 3, lemak: 3.6, takaran_saji: "1 jar, 125g" },
  "TOMATO BASIL": { energi: 196, karbo: 11.5, gula: 7.4, serat: 2, protein: 4.6, lemak: 4, takaran_saji: "1 jar, 125g" },
  "NAPOLITANA": { energi: 172, karbo: 8.6, gula: 6.5, serat: 1.4, protein: 3, lemak: 3.5, takaran_saji: "1 jar, 125g" },


  /* ============================================================
     KATEGORI 6 — PEMANIS/BUMBU
  ============================================================ */
  "GULA": { energi: 48, karbo: 12.5, gula: 12.47, serat: 0, protein: 0, lemak: 0, takaran_saji: "1 sdm, 12.5g" },
  "GULA COKLAT": { energi: 48, karbo: 12.26, gula: 12.13, serat: 0, protein: 0.02, lemak: 0, takaran_saji: "1 sdm" },
  "GARAM": { energi: 0, karbo: 0, gula: 0, serat: 0, protein: 0, lemak: 0, takaran_saji: "1 sdt, 6g" },
  "LADA HITAM": { energi: 6, karbo: 1.47, gula: 0.01, serat: 0.6, protein: 0.24, lemak: 0.07, takaran_saji: "1 sdt, 2.3g" },
  "MADU": { energi: 64, karbo: 17.3, gula: 17.26, serat: 0, protein: 0.06, lemak: 0, takaran_saji: "1 sdm, 21g" },
  "SANTAN": { energi: 230, karbo: 5.54, gula: 3.34, serat: 2.2, protein: 2.29, lemak: 23.84, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 7 — KELAPA, UMBI, DLL.
  ============================================================ */
  "KELAPA": { energi: 354, karbo: 15.23, gula: 6.23, serat: 9, protein: 3.33, lemak: 33.49, takaran_saji: "100g" },
  "AIR KELAPA": { energi: 46, karbo: 8.9, gula: 6.26, serat: 2.6, protein: 1.73, lemak: 0.48, takaran_saji: "240g (1 cup)" },
  "KOLANG KALING": { energi: 103, karbo: 26.47, gula: 23.53, serat: 2.9, protein: 0.02, lemak: 0, takaran_saji: "100g" },
  "MINYAK KELAPA": { energi: 121, karbo: 0, gula: 0, serat: 0, protein: 0, lemak: 13.47, takaran_saji: "1 sdm, 13.6g" },
  "SINGKONG": { energi: 160, karbo: 38.06, gula: 1.7, serat: 1.8, protein: 1.36, lemak: 0.28, takaran_saji: "100g" },
  "TALAS": { energi: 112, karbo: 26.46, gula: 0.4, serat: 4.1, protein: 1.5, lemak: 0.2, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 8 — MINYAK & LEMAK
  ============================================================ */
  "MINYAK SAWIT": { energi: 120, karbo: 0, gula: 0, serat: 0, protein: 0, lemak: 13.6, takaran_saji: "1 sdm, 13.6g" },
  "MINYAK ZAITUN": { energi: 120, karbo: 0, gula: 0, serat: 0, protein: 0, lemak: 13.6, takaran_saji: "1 sdm, 13.6g" },
  "MINYAK BUNGA MATAHARI": { energi: 120, lemak: 13.6, karbo: 0, gula: 0, serat: 0, protein: 0, takaran_saji: "1 sdm" },
  "MINYAK KANOLA": { energi: 120, lemak: 13.6, karbo: 0, gula: 0, serat: 0, protein: 0, takaran_saji: "1 sdm" },
  "MENTEGA": { energi: 717, karbo: 0.06, gula: 0, serat: 0, protein: 0.85, lemak: 81.11, takaran_saji: "100g" },
  "MARGARIN": { energi: 717, karbo: 0.7, gula: 0, serat: 0, protein: 0.16, lemak: 80.71, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 9 — BIJI-BIJIAN
  ============================================================ */
  "CHIA SEEDS": { energi: 486, karbo: 42.12, gula: 0, serat: 34.4, protein: 16.54, lemak: 30.74, takaran_saji: "100g" },
  "FLAX SEEDS": { energi: 534, karbo: 28.88, gula: 1.55, serat: 27.3, protein: 18.29, lemak: 42.16, takaran_saji: "100g" },
  "KUACI SEMANGKA": { energi: 557, karbo: 15.31, gula: 0, serat: 5.4, protein: 28.33, lemak: 47.37, takaran_saji: "100g" },
  "KUACI BUNGA MATAHARI": { energi: 584, karbo: 20, gula: 2.62, serat: 8.6, protein: 20.78, lemak: 51.46, takaran_saji: "100g" },
  "KUACI LABU": { energi: 559, karbo: 10.71, gula: 1.4, serat: 6, protein: 30.23, lemak: 49.05, takaran_saji: "100g" },
  "BIJI WIJEN": { energi: 573, karbo: 23.45, gula: 0.3, serat: 0, protein: 17.73, lemak: 49.67, takaran_saji: "100g" },

  "GRANOLA": { energi: 489, karbo: 53.88, gula: 19.8, serat: 8.9, protein: 13.67, lemak: 24.31, takaran_saji: "100g" },
  "MUESLI": { energi: 354, karbo: 76.7, gula: 20.6, serat: 9.2, protein: 11.2, lemak: 3.3, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 10 — NASI GORENG (3 RESEP)
  ============================================================ */
  "NASI GORENG A": { energi: 261, karbo: 39.7, gula: 1, serat: 1.4, protein: 5.8, lemak: 8.4, takaran_saji: "1 porsi" },
  "NASI GORENG B": { energi: 374, karbo: 39, gula: 3, serat: 2, protein: 11, lemak: 18, takaran_saji: "1 porsi" },
  "NASI GORENG C": { energi: 522, karbo: 41, gula: 3.7, serat: 3.2, protein: 23, lemak: 29, takaran_saji: "1 porsi" },


  /* ============================================================
     KATEGORI 11 — CHICKEN WINGS FLAVORS
  ============================================================ */
  "GARLIC PARMESAN": { energi: 206, karbo: 1, gula: 0, serat: 0, protein: 16, lemak: 15, takaran_saji: "1 pcs" },
  "LEMON PEPPER": { energi: 180, karbo: 1, gula: 0, serat: 1, protein: 15, lemak: 13, takaran_saji: "1 pcs" },
  "RED HOT CAJUN": { energi: 142, karbo: 1, gula: 0, serat: 0, protein: 15, lemak: 8, takaran_saji: "1 pcs" },
  "LOUISIANA RUB": { energi: 171, karbo: 1, gula: 0, serat: 1, protein: 15, lemak: 12, takaran_saji: "1 pcs" },
  "HICKORY SMOKED BBQ": { energi: 171, karbo: 8, gula: 7, serat: 1, protein: 15, lemak: 8, takaran_saji: "1 pcs" },
  "ATOMIC BLAST": { energi: 144, karbo: 2, gula: 0, serat: 0, protein: 15, lemak: 9, takaran_saji: "1 pcs" },


  /* ============================================================
     KATEGORI 12 — KFC (Extra Crispy & Original)
  ============================================================ */
  "KFC EXTRA CRISPY PAHA ATAS": { energi: 330, karbo: 5, gula: 0, serat: 0, protein: 22, lemak: 23, takaran_saji: "112g" },
  "KFC EXTRA CRISPY PAHA BAWAH": { energi: 170, karbo: 5, gula: 0, serat: 0, protein: 10, lemak: 12, takaran_saji: "55g" },
  "KFC EXTRA CRISPY DADA": { energi: 530, karbo: 5, gula: 0, serat: 0, protein: 35, lemak: 35, takaran_saji: "178g" },
  "KFC EXTRA CRISPY SAYAP": { energi: 170, karbo: 5, gula: 0, serat: 0, protein: 10, lemak: 13, takaran_saji: "48g" },

  "KFC ORIGINAL PAHA ATAS": { energi: 280, karbo: 8, gula: 0, serat: 1, protein: 19, lemak: 19, takaran_saji: "104g" },
  "KFC ORIGINAL PAHA BAWAH": { energi: 210, karbo: 4, gula: 0, serat: 1, protein: 12, lemak: 8, takaran_saji: "53g" },
  "KFC ORIGINAL DADA": { energi: 390, karbo: 12, gula: 0, serat: 1, protein: 39, lemak: 21, takaran_saji: "172g" },
  "KFC ORIGINAL SAYAP": { energi: 130, karbo: 3, gula: 0, serat: 0, protein: 10, lemak: 8, takaran_saji: "43g" },


  /* ============================================================
     KATEGORI 13 — BURGER KING
  ============================================================ */
  "WHOPPER": { energi: 660, karbo: 49, gula: 11, serat: 2, protein: 28, lemak: 40, takaran_saji: "1 burger" },
  "DOUBLE WHOPPER": { energi: 900, karbo: 49, gula: 11, serat: 2, protein: 48, lemak: 58, takaran_saji: "1 burger" },
  "CHEESE BURGER": { energi: 280, karbo: 27, gula: 7, serat: 1, protein: 15, lemak: 13, takaran_saji: "1 burger" },
  "FRENCH FRIES": { energi: 380, karbo: 53, gula: 0, serat: 4, protein: 5, lemak: 17, takaran_saji: "medium" },
  "ONION RINGS": { energi: 410, karbo: 53, gula: 5, serat: 4, protein: 6, lemak: 21, takaran_saji: "medium" },
  "ICE CONE": { energi: 190, karbo: 32, gula: 24, serat: 0, protein: 5, lemak: 4.5, takaran_saji: "1 cone" },


  /* ============================================================
     KATEGORI 14 — AYAM MENTAH/REBUS
  ============================================================ */
  "DADA AYAM TANPA KULIT (MENTAH)": { energi: 120, karbo: 0, gula: 0, serat: 0, protein: 22.5, lemak: 2.62, takaran_saji: "100g" },
  "DADA AYAM MENTAH": { energi: 172, karbo: 0, gula: 0, serat: 0, protein: 20.85, lemak: 9.25, takaran_saji: "100g" },
  "PAHA ATAS AYAM MENTAH": { energi: 221, karbo: 0.25, gula: 0, serat: 0, protein: 16.52, lemak: 16.61, takaran_saji: "100g" },
  "PAHA BAWAH AYAM MENTAH": { energi: 214, karbo: 0.17, gula: 0, serat: 0, protein: 16.37, lemak: 15.95, takaran_saji: "100g" },
  "SAYAP AYAM MENTAH": { energi: 191, karbo: 0, gula: 0, serat: 0, protein: 17.52, lemak: 12.85, takaran_saji: "100g" },
  "CEKER AYAM REBUS": { energi: 215, karbo: 0.2, gula: 0, serat: 0, protein: 19.4, lemak: 14.6, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 15 — SEAFOOD
  ============================================================ */
  "KEPITING": { energi: 87, karbo: 0.04, gula: 0, serat: 0, protein: 18.06, lemak: 1.08, takaran_saji: "100g" },
  "CUMI-CUMI": { energi: 92, karbo: 3.08, gula: 0, serat: 0, protein: 15.58, lemak: 1.38, takaran_saji: "100g" },
  "LOBSTER": { energi: 112, karbo: 2.43, gula: 0, serat: 0, protein: 20.69, lemak: 1.51, takaran_saji: "100g" },
  "UDANG": { energi: 85, karbo: 0, gula: 0, serat: 0, protein: 20.51, lemak: 1.59, takaran_saji: "100g" },
  "KERANG": { energi: 86, karbo: 3.57, gula: 0, serat: 0, protein: 14.67, lemak: 0.96, takaran_saji: "100g" },
  "TIRAM": { energi: 59, karbo: 5.53, gula: 0, serat: 0, protein: 5.22, lemak: 1.55, takaran_saji: "100g" },


  /* ============================================================
     KATEGORI 16 — DAGING SAPI & BABI
  ============================================================ */
  "TENDERLOIN": { energi: 151, karbo: 0.01, gula: 0, serat: 0, protein: 20.53, lemak: 7.63, takaran_saji: "100g" },
  "RIB EYE": { energi: 217, karbo: 0.11, gula: 0, serat: 0, protein: 18.9, lemak: 15.21, takaran_saji: "100g" },
  "TOP SIRLOIN": { energi: 127, karbo: 0.01, gula: 0, serat: 0, protein: 21.77, lemak: 4.45, takaran_saji: "100g" },
  "PORK LOIN": { energi: 198, karbo: 0, gula: 0, serat: 0, protein: 19.74, lemak: 12.58, takaran_saji: "100g" },
  "PORK RIB": { energi: 211, karbo: 0, gula: 0, serat: 0, protein: 19.97, lemak: 14.01, takaran_saji: "100g" },
  "PORK BELLY": { energi: 518, karbo: 0, gula: 0, serat: 0, protein: 9.34, lemak: 53.01, takaran_saji: "100g" },


  /* ================================
     KATEGORI 17 — ES KEPAL MILO
  ================================ */
  "ES BATU": {
    energi: 0,
    karbo: 0,
    gula: 0,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "matang, 100g"
  },
  "SUSU BUBUK MILO": {
    energi: 80,
    karbo: 13,
    gula: 8,
    serat: 0,
    protein: 3,
    lemak: 2,
    takaran_saji: "per sachet, 18g"
  },
  "KENTAL MANIS COKELAT": {
    energi: 135,
    karbo: 23,
    gula: 19,
    serat: 0,
    protein: 1,
    lemak: 4.5,
    takaran_saji: "4 sdm, 40g"
  },
  "MEISES COKELAT": {
    energi: 120,
    karbo: 20,
    gula: 16,
    serat: 2,
    protein: 0,
    lemak: 4,
    takaran_saji: "1 porsi, 25g"
  },
  "OREO": {
    energi: 140,
    karbo: 21,
    gula: 11,
    serat: 1,
    protein: 1,
    lemak: 6,
    takaran_saji: "3 keping, 29.4g"
  },
  "WAFER COKELAT": {
    energi: 90,
    karbo: 14,
    gula: 5,
    serat: 0,
    protein: 1,
    lemak: 3.5,
    takaran_saji: "1 porsi, 19g"
  },

  /* ================================
     KATEGORI 18 — MOONCAKE
  ================================ */
  "BAKED LOTUS PASTE MOONCAKE": {
    energi: 191,
    karbo: 25.38,
    gula: 0,          // tidak tercantum
    serat: 1.34,
    protein: 2.87,
    lemak: 8.66,
    takaran_saji: "1 slice, 50g"
  },
  "BAKED LOTUS PASTE MOONCAKE (SINGLE EGG YOLK)": {
    energi: 197,
    karbo: 20.79,
    gula: 0,
    serat: 0.97,
    protein: 3.2,
    lemak: 11.27,
    takaran_saji: "1 slice, 47g"
  },
  "BAKED LOTUS PASTE MOONCAKE (DOUBLE EGG YOLK)": {
    energi: 223,
    karbo: 20.5,
    gula: 0,
    serat: 0.85,
    protein: 4.05,
    lemak: 13.79,
    takaran_saji: "1 slice, 48g"
  },
  "RED BEAN PASTE MOONCAKE": {
    energi: 185,
    karbo: 27.14,
    gula: 0,
    serat: 2.48,
    protein: 2.76,
    lemak: 7.18,
    takaran_saji: "1 slice, 50g"
  },
  "SNOW SKIN LOTUS MOONCAKE": {
    energi: 187,
    karbo: 26.36,
    gula: 0,
    serat: 1.16,
    protein: 2.92,
    lemak: 8.04,
    takaran_saji: "1 slice, 50g"
  },
  "MIXED NUT & HAM MOONCAKE": {
    energi: 245,
    karbo: 21.38,
    gula: 0,
    serat: 2.08,
    protein: 5.4,
    lemak: 15.39,
    takaran_saji: "1 slice, 50g"
  },

  /* ====================================
     KATEGORI 19 — CHEESECAKE FACTORY
  ==================================== */
  "ORIGINAL CHEESECAKE": {
    energi: 830,
    karbo: 64,
    gula: 52,
    serat: 1,
    protein: 12,
    lemak: 58,
    takaran_saji: "1 slice"
  },
  "HOT FUDGE SUNDAE": {
    energi: 1310,
    karbo: 116,
    gula: 94,
    serat: 6,
    protein: 20,
    lemak: 86,
    takaran_saji: "1 porsi"
  },
  "OREO DREAM EXTREME CHEESECAKE": {
    energi: 1620,
    karbo: 178,
    gula: 134,
    serat: 7,
    protein: 17,
    lemak: 99,
    takaran_saji: "1 slice"
  },
  "OREO MILKSHAKE": {
    energi: 1680,
    karbo: 183,
    gula: 131,
    serat: 3,
    protein: 27,
    lemak: 96,
    takaran_saji: "1 porsi"
  },
  "ULTIMATE RED VELVET CHEESECAKE": {
    energi: 1570,
    karbo: 125,
    gula: 105,
    serat: 4,
    protein: 14,
    lemak: 116,
    takaran_saji: "1 slice"
  },
  "CARROT CAKE": {
    energi: 1710,
    karbo: 146,
    gula: 117,
    serat: 5,
    protein: 15,
    lemak: 122,
    takaran_saji: "1 slice"
  },

  /* ================================
     KATEGORI 20 — KRISPY KREME
  ================================ */
  "ORIGINAL GLAZED DONUT": {
    energi: 190,
    karbo: 21,
    gula: 10,
    serat: 1,
    protein: 3,
    lemak: 11,
    takaran_saji: "1 donut, 49g"
  },
  "CLASSIC CINNAMON DONUT": {
    energi: 190,
    karbo: 21,
    gula: 8,
    serat: 1,
    protein: 3,
    lemak: 11,
    takaran_saji: "1 donut, 45g"
  },
  "CHOCOLATE ICED DONUT": {
    energi: 240,
    karbo: 33,
    gula: 20,
    serat: 1,
    protein: 3,
    lemak: 11,
    takaran_saji: "1 donut, 63g"
  },
  "OREO CHOCOLATE CREAM DONUT": {
    energi: 390,
    karbo: 49,
    gula: 27,
    serat: 3,
    protein: 4,
    lemak: 19,
    takaran_saji: "1 donut, 96g"
  },
  "MINI ORIGINAL GLAZED DONUT": {
    energi: 83,
    karbo: 10,
    gula: 4.7,
    serat: 0.3,
    protein: 1,
    lemak: 4.3,
    takaran_saji: "1 mini donut, 23.3g"
  },
  "GLAZED CHOCOLATE CAKE DONUT": {
    energi: 250,
    karbo: 38,
    gula: 21,
    serat: 1,
    protein: 3,
    lemak: 10,
    takaran_saji: "1 donut, 71g"
  },

  /* ================================
     KATEGORI 21 — TONY ROMA'S
  ================================ */
  "POTATO SKIN (SOUR CREAM)": {
    energi: 751,
    karbo: 41,
    gula: 2,
    serat: 0,
    protein: 35,
    lemak: 51,
    takaran_saji: "1 porsi"
  },
  "ONION LOAF (BBQ SAUCE)": {
    energi: 1200,
    karbo: 205,
    gula: 48,
    serat: 12,
    protein: 32,
    lemak: 23,
    takaran_saji: "1 porsi"
  },
  "BABY BACK RIBS (REGULAR SLAB)": {
    energi: 563,
    karbo: 55,
    gula: 50,
    serat: 0,
    protein: 33,
    lemak: 25,
    takaran_saji: "1 porsi, 454g"
  },
  "NEW YORK STRIPLOIN": {
    energi: 1001,
    karbo: 1,
    gula: 0,
    serat: 0,
    protein: 62,
    lemak: 76,
    takaran_saji: "1 porsi, 340g"
  },
  "BAKED POTATO (TONY ROMA'S)": {
    energi: 315,
    karbo: 37,
    gula: 3,
    serat: 5,
    protein: 7,
    lemak: 11,
    takaran_saji: "1 porsi"
  },
  "COLE SLAW (TONY ROMA'S)": {
    energi: 126,
    karbo: 12,
    gula: 9,
    serat: 3,
    protein: 1,
    lemak: 7,
    takaran_saji: "1 porsi"
  },
  "FRENCH FRIES (TONY ROMA'S)": {
    energi: 404,
    karbo: 48,
    gula: 0,
    serat: 4,
    protein: 5,
    lemak: 21,
    takaran_saji: "1 porsi"
  },
  "CORN ON THE COB (TONY ROMA'S)": {
    energi: 223,
    karbo: 37,
    gula: 5,
    serat: 4,
    protein: 6,
    lemak: 2,
    takaran_saji: "1 porsi"
  },
  "MASHED POTATOES (TONY ROMA'S)": {
    energi: 338,
    karbo: 37,
    gula: 3,
    serat: 3,
    protein: 6,
    lemak: 18,
    takaran_saji: "1 porsi"
  },
  "SAUCE BLUE RIDGE SMOKIES": {
    energi: 66,
    karbo: 15,
    gula: 11,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 porsi, 43g"
  },
  "SAUCE BOURBON BBQ": {
    energi: 61,
    karbo: 15,
    gula: 12,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 porsi, 43g"
  },
  "SAUCE CAROLINA HONEY": {
    energi: 90,
    karbo: 22,
    gula: 19,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 porsi, 43g"
  },
  "SAUCE ORIGINAL": {
    energi: 82,
    karbo: 20,
    gula: 17,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 porsi, 43g"
  },
  "SAUCE RED HOTS": {
    energi: 57,
    karbo: 13,
    gula: 11,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 porsi, 43g"
  },

  /* ================================
     KATEGORI 22 — YOSHINOYA
  ================================ */
  "BEEF BOWL REGULAR": {
    energi: 730,
    karbo: 91,
    gula: 5,
    serat: 3,
    protein: 30,
    lemak: 27,
    takaran_saji: "regular bowl, 425g"
  },
  "BEEF BOWL LARGE": {
    energi: 1040,
    karbo: 131,
    gula: 8,
    serat: 5,
    protein: 43,
    lemak: 38,
    takaran_saji: "large bowl, 610g"
  },
  "TERIYAKI CHICKEN BOWL REGULAR": {
    energi: 790,
    karbo: 110,
    gula: 16,
    serat: 3,
    protein: 48,
    lemak: 18,
    takaran_saji: "regular bowl, 572g"
  },
  "TERIYAKI CHICKEN BOWL LARGE": {
    energi: 1140,
    karbo: 165,
    gula: 25,
    serat: 5,
    protein: 66,
    lemak: 25,
    takaran_saji: "large bowl, 903g"
  },
  "VEGGIE BEEF BOWL REGULAR": {
    energi: 650,
    karbo: 95,
    gula: 4,
    serat: 3,
    protein: 24,
    lemak: 20,
    takaran_saji: "regular bowl, 496g"
  },
  "VEGGIE BEEF BOWL LARGE": {
    energi: 960,
    karbo: 141,
    gula: 8,
    serat: 4,
    protein: 35,
    lemak: 29,
    takaran_saji: "large bowl, 808g"
  },

  /* ==================================
     KATEGORI 23 — SANSAI GRILL SUSHI
  ================================== */
  "NIGIRI SALMON": {
    energi: 145,
    karbo: 3,
    gula: 0,
    serat: 0.5,
    protein: 9,
    lemak: 2,
    takaran_saji: "1 piece, 28.5g"
  },
  "NIGIRI TUNA": {
    energi: 131,
    karbo: 3,
    gula: 0,
    serat: 0.5,
    protein: 4,
    lemak: 1,
    takaran_saji: "1 piece, 28.5g"
  },
  "HAND ROLL UNAGI": {
    energi: 152,
    karbo: 14,
    gula: 1,
    serat: 1,
    protein: 9,
    lemak: 6,
    takaran_saji: "1 roll, 116g"
  },
  "HAND ROLL SHRIMP": {
    energi: 90,
    karbo: 9,
    gula: 0.5,
    serat: 1,
    protein: 8,
    lemak: 2,
    takaran_saji: "1 roll, 102g"
  },
  "DRAGON ROLL": {
    energi: 373,
    karbo: 65.5,
    gula: 12,
    serat: 3,
    protein: 12,
    lemak: 8,
    takaran_saji: "1 roll, 342g"
  },
  "RED BULL ROLL": {
    energi: 484,
    karbo: 72,
    gula: 28,
    serat: 2,
    protein: 28,
    lemak: 7.5,
    takaran_saji: "1 roll, 337.5g"
  },

  /* ================================
     KATEGORI 24 — PIZZA HUT
  ================================ */
  "MEAT LOVER'S LARGE PAN": {
    energi: 470,
    karbo: 36,
    gula: 17,
    serat: 2,
    protein: 19,
    lemak: 28,
    takaran_saji: "1 large slice, 175g"
  },
  "MEAT LOVER'S PERSONAL PAN": {
    energi: 210,
    karbo: 17,
    gula: 2,
    serat: 1,
    protein: 8,
    lemak: 12,
    takaran_saji: "1 personal slice, 81g"
  },
  "SUPER SUPREME LARGE PAN": {
    energi: 410,
    karbo: 37,
    gula: 2,
    serat: 3,
    protein: 16,
    lemak: 22,
    takaran_saji: "1 large slice, 172g"
  },
  "SUPER SUPREME PERSONAL PAN": {
    energi: 170,
    karbo: 17,
    gula: 2,
    serat: 1,
    protein: 7,
    lemak: 9,
    takaran_saji: "1 personal slice, 77g"
  },
  "DELUXE CHEESE LARGE PAN": {
    energi: 380,
    karbo: 37,
    gula: 3,
    serat: 3,
    protein: 16,
    lemak: 19,
    takaran_saji: "1 large slice, 150g"
  },
  "DELUXE CHEESE PERSONAL PAN": {
    energi: 150,
    karbo: 17,
    gula: 2,
    serat: 0,
    protein: 6,
    lemak: 6,
    takaran_saji: "1 personal slice, 65g"
  },

  /* ================================
     KATEGORI 25 — TEH KEMASAN
  ================================ */
  "TEH BOTOL ORIGINAL": {
    energi: 140,
    karbo: 34,
    gula: 32,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 botol, 450ml"
  },
  "TEH BOTOL LESS SUGAR": {
    energi: 90,
    karbo: 22,
    gula: 22,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 botol, 450ml"
  },
  "TEH BOTOL TAWAR": {
    energi: 0,
    karbo: 0,
    gula: 0,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 botol, 350ml"
  },
  "TEH PUCUK HARUM ORIGINAL": {
    energi: 140,
    karbo: 36,
    gula: 36,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 botol, 500ml"
  },
  "FRESTEA ORIGINAL": {
    energi: 160,
    karbo: 40,
    gula: 37,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 botol, 500ml"
  },
  "TEH GELAS ORIGINAL": {
    energi: 115,
    karbo: 45,
    gula: 40,
    serat: 0,
    protein: 0,
    lemak: 0,
    takaran_saji: "1 botol, 500ml"
  },

  /* =========================
     STARBUCKS
  ========================= */
  "CAPPUCCINO WHOLE MILK": {
    energi: 140, karbo: 12, gula: 0, serat: 0, protein: 7, lemak: 7,
    takaran_saji: "1 gelas"
  },
  "CAPPUCCINO NON FAT MILK": {
    energi: 80, karbo: 12, gula: 0, serat: 0, protein: 8, lemak: 0,
    takaran_saji: "1 gelas"
  },
  "HOT CARAMEL MACCHIATO WHOLE MILK": {
    energi: 280, karbo: 35, gula: 0, serat: 0, protein: 10, lemak: 11,
    takaran_saji: "1 gelas"
  },
  "HOT CARAMEL MACCHIATO NON FAT MILK": {
    energi: 200, karbo: 36, gula: 0, serat: 0, protein: 11, lemak: 15,
    takaran_saji: "1 gelas"
  },
  "GREENTEA FRAPPUCCINO": {
    energi: 320, karbo: 64, gula: 0, serat: 0, protein: 5, lemak: 4.5,
    takaran_saji: "1 gelas (tanpa whipped)"
  },
  "GREENTEA FRAPPUCCINO WHIPPED": {
    energi: 430, karbo: 68, gula: 0, serat: 0, protein: 6, lemak: 16,
    takaran_saji: "1 gelas (dengan whipped)"
  },

  "HOT CAFFE MOCHA WHOLE MILK": {
    energi: 330, karbo: 42, gula: 0, serat: 0, protein: 13, lemak: 12,
    takaran_saji: "1 gelas"
  },
  "HOT CAFFE MOCHA WHOLE MILK WHIPPED": {
    energi: 400, karbo: 44, gula: 0, serat: 0, protein: 13, lemak: 19,
    takaran_saji: "1 gelas (whipped)"
  },
  "HOT CAFFE MOCHA NON FAT MILK": {
    energi: 250, karbo: 42, gula: 0, serat: 0, protein: 13, lemak: 2.5,
    takaran_saji: "1 gelas"
  },
  "HOT CAFFE MOCHA NON FAT MILK WHIPPED": {
    energi: 320, karbo: 44, gula: 0, serat: 0, protein: 14, lemak: 10,
    takaran_saji: "1 gelas (whipped)"
  },
  "ICED CAFFE MOCHA WHOLE MILK": {
    energi: 250, karbo: 36, gula: 0, serat: 0, protein: 9, lemak: 8,
    takaran_saji: "1 gelas"
  },
  "ICED CAFFE MOCHA WHOLE MILK WHIPPED": {
    energi: 360, karbo: 39, gula: 0, serat: 0, protein: 9, lemak: 19,
    takaran_saji: "1 gelas (whipped)"
  },
  "ICED CAFFE MOCHA NON FAT MILK": {
    energi: 200, karbo: 36, gula: 0, serat: 0, protein: 9, lemak: 2.5,
    takaran_saji: "1 gelas"
  },
  "ICED CAFFE MOCHA NON FAT MILK WHIPPED": {
    energi: 320, karbo: 40, gula: 0, serat: 0, protein: 10, lemak: 14,
    takaran_saji: "1 gelas (whipped)"
  },
  "JAVA CHIP FRAPPUCCINO": {
    energi: 350, karbo: 68, gula: 0, serat: 0, protein: 5, lemak: 7,
    takaran_saji: "1 gelas"
  },
  "JAVA CHIP FRAPPUCCINO WHIPPED": {
    energi: 470, karbo: 72, gula: 0, serat: 0, protein: 6, lemak: 18,
    takaran_saji: "1 gelas (whipped)"
  },

  /* =========================
     CHATIME
  ========================= */
  "PEARL MILK TEA": {
    energi: 374, karbo: 67, gula: 39.5, serat: 0, protein: 1, lemak: 11,
    takaran_saji: "1 gelas"
  },
  "MATCHA RED BEAN SMOOTHIE": {
    energi: 384, karbo: 67, gula: 58, serat: 0, protein: 4.5, lemak: 10.5,
    takaran_saji: "1 gelas"
  },
  "CHATIME MILK TEA": {
    energi: 302, karbo: 44.5, gula: 39.5, serat: 0, protein: 1.5, lemak: 13,
    takaran_saji: "1 gelas"
  },
  "MATCHA TEA LATTE": {
    energi: 190, karbo: 31.5, gula: 30, serat: 0, protein: 6.5, lemak: 4,
    takaran_saji: "1 gelas"
  },
  "MANGO SMOOTHIE": {
    energi: 228, karbo: 55.5, gula: 54, serat: 0, protein: 0.5, lemak: 0.5,
    takaran_saji: "1 gelas"
  },
  "TARO MILK TEA": {
    energi: 399, karbo: 70, gula: 54.5, serat: 0, protein: 2, lemak: 12,
    takaran_saji: "1 gelas"
  },

  /* =========================
     KOPI SIAP MINUM (BOTOL/KALENG)
  ========================= */
  "NESCAFE BLACK": {
    energi: 60, karbo: 15, gula: 12, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 kotak, 200ml"
  },
  "NESCAFE LATTE": {
    energi: 130, karbo: 22, gula: 18, serat: 0, protein: 4, lemak: 3.5,
    takaran_saji: "1 kaleng, 240ml"
  },
  "WHITE KOFFIE LUWAK": {
    energi: 130, karbo: 23, gula: 21, serat: 0, protein: 4, lemak: 2,
    takaran_saji: "1 botol, 240ml"
  },
  "KOPIKO 78C COFFEE LATTE": {
    energi: 160, karbo: 28, gula: 24, serat: 0, protein: 4, lemak: 3,
    takaran_saji: "1 botol, 240ml"
  },
  "GOOD DAY CAPPUCCINO": {
    energi: 170, karbo: 32, gula: 25, serat: 7, protein: 1, lemak: 3.5,
    takaran_saji: "1 botol, 250ml"
  },
  "ABC EXO MILK COFFEE": {
    energi: 160, karbo: 24, gula: 22, serat: 2, protein: 8, lemak: 3.5,
    takaran_saji: "1 botol, 230ml"
  },

  /* =========================
     MINUMAN ISOTONIK / AIR RASA
  ========================= */
  "POCARI SWEAT": {
    energi: 70, karbo: 17, gula: 16, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 porsi, 250ml"
  },
  "HYDRO COCO": {
    energi: 60, karbo: 18, gula: 10, serat: 7, protein: 0, lemak: 0,
    takaran_saji: "1 porsi, 250ml"
  },
  "MIZONE": {
    energi: 45, karbo: 11, gula: 11, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 porsi, 350ml"
  },
  "COOLANT": {
    energi: 100, karbo: 25, gula: 0, serat: 23, protein: 0, lemak: 0,
    takaran_saji: "1 porsi, 350ml"
  },
  "NU OCEANA": {
    energi: 80, karbo: 19, gula: 18, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 porsi, 250ml"
  },
  "YOU C1000 ORANGE WATER": {
    energi: 160, karbo: 40, gula: 40, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 porsi, 500ml"
  },

  /* =========================
     JUICE BUA-VITA
  ========================= */
  "BUAVITA APPLE": {
    energi: 110, karbo: 25, gula: 23, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 kotak"
  },
  "BUAVITA ORANGE": {
    energi: 120, karbo: 28, gula: 23, serat: 0.5, protein: 0, lemak: 0,
    takaran_saji: "1 kotak"
  },
  "BUAVITA GUAVA": {
    energi: 130, karbo: 30, gula: 20, serat: 4, protein: 1, lemak: 0,
    takaran_saji: "1 kotak"
  },
  "BUAVITA MANGO": {
    energi: 130, karbo: 30, gula: 23, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 kotak"
  },
  "BUAVITA ROYALE SUNSHINE CARROT": {
    energi: 120, karbo: 28, gula: 25, serat: 2, protein: 0, lemak: 0,
    takaran_saji: "1 kotak"
  },
  "BUAVITA ROYALE CHLORO BROCCOLI": {
    energi: 120, karbo: 29, gula: 27, serat: 0, protein: 0, lemak: 0,
    takaran_saji: "1 kotak"
  },

  /* =========================
     MI INSTAN & RAMEN
  ========================= */
  "INDOMIE SALTED EGG": {
    energi: 480, karbo: 53, gula: 6, serat: 2, protein: 11, lemak: 25,
    takaran_saji: "1 bungkus, 100g"
  },
  "INDOMIE GORENG SAMBAL RICA-RICA": {
    energi: 420, karbo: 49, gula: 3, serat: 7, protein: 8, lemak: 22,
    takaran_saji: "1 bungkus, 85g"
  },
  "INDOMIE GORENG SAMBAL MATAH": {
    energi: 410, karbo: 51, gula: 2, serat: 6, protein: 8, lemak: 20,
    takaran_saji: "1 bungkus, 85g"
  },
  "SAMYANG BULDAK RAMEN CHEESE": {
    energi: 550, karbo: 84, gula: 7, serat: 1, protein: 13, lemak: 18,
    takaran_saji: "1 bungkus, 140g"
  },
  "SAMYANG EXTREME BULDAK RAMEN": {
    energi: 530, karbo: 85, gula: 7, serat: 1, protein: 12, lemak: 16,
    takaran_saji: "1 bungkus, 140g"
  },
  "SAMYANG BULDAK RAMEN STEW": {
    energi: 540, karbo: 69, gula: 7, serat: 1, protein: 10, lemak: 16,
    takaran_saji: "1 bungkus, 145g"
  },

  /* =========================
     SNACK COKELAT / BISCUIT
  ========================= */
  "OREO": {
    energi: 140, karbo: 21, gula: 11, serat: 1, protein: 1, lemak: 6,
    takaran_saji: "3 keping, 29.4g"
  },
  "TIM TAM CHOCOLATE": {
    energi: 150, karbo: 21, gula: 11, serat: 2, protein: 2, lemak: 7,
    takaran_saji: "1 porsi, 30g"
  },
  "CHOCO PIE LOTTE": {
    energi: 120, karbo: 19, gula: 10, serat: 1, protein: 1, lemak: 4.5,
    takaran_saji: "1 pack, 28g"
  },
  "GOOD TIME DOUBLE CHOC CHOCOCHIPS": {
    energi: 80, karbo: 11, gula: 4, serat: 2, protein: 1, lemak: 3.5,
    takaran_saji: "1 porsi, 16g"
  },
  "SERENA EGG ROLLS CHOCOLATE": {
    energi: 80, karbo: 8, gula: 4, serat: 1, protein: 1, lemak: 4.5,
    takaran_saji: "1 porsi, 14g"
  },
  "HELLO PANDA CHOCOLATE": {
    energi: 230, karbo: 30, gula: 12, serat: 1, protein: 3, lemak: 10,
    takaran_saji: "1 porsi, 45g"
  },

  "WALENS CHOCO SOES": {
    energi: 140, karbo: 14, gula: 8, serat: 0, protein: 2, lemak: 8,
    takaran_saji: "1 porsi, 25g"
  },
  "NISSIN CHOCOLATE WAFERS": {
    energi: 140, karbo: 14, gula: 7, serat: 0, protein: 2, lemak: 9,
    takaran_saji: "1 porsi, 25g"
  },
  "SELAMAT CHOCOLATE WAFER": {
    energi: 160, karbo: 19, gula: 12, serat: 0, protein: 2, lemak: 8,
    takaran_saji: "1 porsi, 30g"
  },
  "LOACKER CHOCOLATE": {
    energi: 511, karbo: 59, gula: 27, serat: 0, protein: 7.7, lemak: 26,
    takaran_saji: "1 porsi, 100g"
  },
  "TANGO CHOCOLATE": {
    energi: 100, karbo: 14, gula: 5, serat: 0, protein: 1, lemak: 4,
    takaran_saji: "1 porsi, 20g"
  },

  /* =========================
     ENERGY BAR / CEMILAN SEHAT
  ========================= */
  "FITBAR": {
    energi: 90, karbo: 14, gula: 4, serat: 1, protein: 3, lemak: 2.5,
    takaran_saji: "1 bar, 24g"
  },
  "L-MEN BAR": {
    energi: 100, karbo: 17, gula: 7, serat: 2, protein: 3, lemak: 2.5,
    takaran_saji: "1 bar, 25g"
  },
  "HEAVENLY BLUSH BAR": {
    energi: 90, karbo: 15, gula: 5, serat: 4, protein: 2, lemak: 2.5,
    takaran_saji: "1 bar, 25g"
  },
  "WRP BAR": {
    energi: 80, karbo: 14, gula: 7, serat: 2, protein: 1, lemak: 3.5,
    takaran_saji: "1 bar, 20g"
  },
  "SNICKERS BAR": {
    energi: 175, karbo: 21, gula: 16, serat: 1, protein: 3.5, lemak: 8.75,
    takaran_saji: "1 bar, 35g"
  },
  "SOYJOY": {
    energi: 150, karbo: 12, gula: 7, serat: 5, protein: 5, lemak: 9,
    takaran_saji: "1 bar, 30g"
  }
};


/* ============================================================
   EXPORT UNTUK NODE / FRONTEND
=============================================================== */


// ==============================
// MODE GELAP / TERANG + NAVBAR
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     0. THEME & NAVBAR
  ========================================================= */
  const body         = document.body;
  const toggleSwitch = document.getElementById('darkmode-toggle');
  const navToggle    = document.getElementById('navToggle');
  const navMenu      = document.querySelector('.nav-right') || document.querySelector('.nav-menu');

  // Tema awal dari localStorage
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    body.classList.add('light');
    if (toggleSwitch) toggleSwitch.checked = true;
  }

  // Toggle dark / light
  if (toggleSwitch) {
    toggleSwitch.addEventListener('change', function () {
      if (this.checked) {
        body.classList.add('light');
        localStorage.setItem('theme', 'light');
      } else {
        body.classList.remove('light');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // Navbar hamburger (mobile)
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      body.classList.toggle('nav-open');
      this.classList.toggle('active');
    });

    // klik link → tutup menu
    navMenu.addEventListener('click', function (e) {
      if (e.target.tagName.toLowerCase() === 'a') {
        body.classList.remove('nav-open');
        navToggle.classList.remove('active');
      }
    });
  }

  /* =========================================================
     HELPER STORAGE
  ========================================================= */
  const STORAGE_GIZI_KEY   = 'giziTargets';
  const STORAGE_ASUPAN_KEY = 'asupanList';

  function loadJSON(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /* =========================================================
     1. HALAMAN PERHITUNGAN
  ========================================================= */
  const usiaEl           = document.getElementById('usia');
  const jenisKelaminEl   = document.getElementById('jenisKelamin');
  const tinggiEl         = document.getElementById('tinggi');
  const beratEl          = document.getElementById('berat');
  const aktivitasEl      = document.getElementById('aktivitas');

  const imtValueEl       = document.getElementById('imtValue');
  const statusGiziEl     = document.getElementById('statusGizi');
  const tdeeValueEl      = document.getElementById('tdeeValue');
  const bbiValueEl       = document.getElementById('bbiValue');
  const bbi22ValueEl     = document.getElementById('bbiValue22') || document.getElementById('bbi22Value');
  const karboTargetEl    = document.getElementById('karboTargetValue');
  const proteinTargetEl  = document.getElementById('proteinTargetValue');
  const lemakTargetEl    = document.getElementById('lemakTargetValue');

  const btnHitung        = document.getElementById('btnHitung');
  const btnResetData     = document.getElementById('btnResetData');

  const storedGizi = loadJSON(STORAGE_GIZI_KEY, null);
  if (storedGizi && storedGizi.raw && usiaEl && jenisKelaminEl) {
    const r = storedGizi.raw;
    usiaEl.value         = r.usia      ?? '';
    jenisKelaminEl.value = r.jk        ?? '';
    tinggiEl.value       = r.tinggiCm  ?? '';
    beratEl.value        = r.berat     ?? '';
    aktivitasEl.value    = r.aktivitas ?? '';

    if (storedGizi.bmi && imtValueEl)          imtValueEl.textContent      = storedGizi.bmi.toFixed(2);
    if (storedGizi.kategori && statusGiziEl)   statusGiziEl.textContent    = storedGizi.kategori;
    if (storedGizi.tdee && tdeeValueEl)        tdeeValueEl.textContent     = `${storedGizi.tdee} kkal/hari`;
    if (storedGizi.bbi && bbiValueEl)          bbiValueEl.textContent      = `${storedGizi.bbi.toFixed(1)} kg`;
    if (storedGizi.bbiImt22 && bbi22ValueEl)   bbi22ValueEl.textContent    = `${storedGizi.bbiImt22.toFixed(1)} kg`;
    if (storedGizi.protein && proteinTargetEl) proteinTargetEl.textContent = `${storedGizi.protein} g/hari`;
    if (storedGizi.lemak && lemakTargetEl)     lemakTargetEl.textContent   = `${storedGizi.lemak} g/hari`;
    if (storedGizi.karbo && karboTargetEl)     karboTargetEl.textContent   = `${storedGizi.karbo} g/hari`;
  }

  if (btnHitung) {
    btnHitung.addEventListener('click', () => {
      const usia      = parseFloat(usiaEl?.value || '');
      const jk        = jenisKelaminEl?.value || '';
      const tinggiCm  = parseFloat(tinggiEl?.value || '');
      const berat     = parseFloat(beratEl?.value || '');
      const aktivitas = parseFloat(aktivitasEl?.value || '');

      if (!usia || !jk || !tinggiCm || !berat || !aktivitas) {
        alert('Mohon lengkapi semua data terlebih dahulu.');
        return;
      }

      const tinggiM = tinggiCm / 100;
      const bmi     = berat / (tinggiM * tinggiM);

      let kategori;
      if (bmi < 18.5) kategori = 'Kurus';
      else if (bmi < 23) kategori = 'Normal';
      else if (bmi < 27) kategori = 'Gemuk (risiko ringan)';
      else kategori = 'Obesitas (risiko tinggi)';

      // BMR Mifflin St. Jeor
      let bmr;
      if (jk === 'pria') {
        bmr = (10 * berat) + (6.25 * tinggiCm) - (5 * usia) + 5;
      } else {
        bmr = (10 * berat) + (6.25 * tinggiCm) - (5 * usia) - 161;
      }

      const tdee = bmr * aktivitas;

      const bbi      = (tinggiCm - 100) * 0.9;
      const bbiImt22 = 22 * tinggiM * tinggiM;

      const proteinTarget = Math.round(bbi);
      const lemakTarget   = Math.round(0.25 * tdee / 9);
      const karboTarget   = Math.round(0.55 * tdee / 4);
      const tdeeRound     = Math.round(tdee);

      if (imtValueEl)      imtValueEl.textContent      = bmi.toFixed(2);
      if (statusGiziEl)    statusGiziEl.textContent    = kategori;
      if (tdeeValueEl)     tdeeValueEl.textContent     = `${tdeeRound} kkal/hari`;
      if (bbiValueEl)      bbiValueEl.textContent      = `${bbi.toFixed(1)} kg`;
      if (bbi22ValueEl)    bbi22ValueEl.textContent    = `${bbiImt22.toFixed(1)} kg`;
      if (proteinTargetEl) proteinTargetEl.textContent = `${proteinTarget} g/hari`;
      if (lemakTargetEl)   lemakTargetEl.textContent   = `${lemakTarget} g/hari`;
      if (karboTargetEl)   karboTargetEl.textContent   = `${karboTarget} g/hari`;

      saveJSON(STORAGE_GIZI_KEY, {
        tdee:    tdeeRound,
        protein: proteinTarget,
        lemak:   lemakTarget,
        karbo:   karboTarget,
        bmi,
        kategori,
        bbi,
        bbiImt22,
        raw: { usia, jk, tinggiCm, berat, aktivitas }
      });

      alert('Perhitungan berhasil. Data tersimpan sampai Anda reset.');
    });
  }

  if (btnResetData) {
    btnResetData.addEventListener('click', () => {
      [usiaEl, tinggiEl, beratEl].forEach(el => el && (el.value = ''));
      if (jenisKelaminEl) jenisKelaminEl.value = '';
      if (aktivitasEl)    aktivitasEl.value    = '';

      if (imtValueEl)      imtValueEl.textContent      = '-';
      if (statusGiziEl)    statusGiziEl.textContent    = '-';
      if (tdeeValueEl)     tdeeValueEl.textContent     = '- kkal/hari';
      if (bbiValueEl)      bbiValueEl.textContent      = '- kg';
      if (bbi22ValueEl)    bbi22ValueEl.textContent    = '- kg';
      if (proteinTargetEl) proteinTargetEl.textContent = '- g/hari';
      if (lemakTargetEl)   lemakTargetEl.textContent   = '- g/hari';
      if (karboTargetEl)   karboTargetEl.textContent   = '- g/hari';

      localStorage.removeItem(STORAGE_GIZI_KEY);
    });
  }

  /* =========================================================
     2. HALAMAN TRACKING
  ========================================================= */
  const foodSelect      = document.getElementById('pilihMakanan');
  const gramInput       = document.getElementById('jumlahGram');
  const btnTambahAsupan = document.getElementById('btnTambahAsupan');
  const btnResetAsupan  = document.getElementById('btnResetAsupan');

  const tabelBody       = document.getElementById('tabelAsupanBody');
  const totalGramEl2    = document.getElementById('totalGram');
  const totalEnergiEl   = document.getElementById('totalEnergi');
  const totalKarboEl    = document.getElementById('totalKarbo');
  const totalGulaEl     = document.getElementById('totalGula');
  const totalSeratEl    = document.getElementById('totalSerat');
  const totalProteinEl  = document.getElementById('totalProtein');
  const totalLemakEl    = document.getElementById('totalLemak');

  const progressKaloriEl  = document.getElementById('progressKalori');
  const progressProteinEl = document.getElementById('progressProtein');
  const progressLemakEl   = document.getElementById('progressLemak');
  const progressKarboEl   = document.getElementById('progressKarbo');

  const giziTarget = storedGizi || loadJSON(STORAGE_GIZI_KEY, {
    tdee: 0, protein: 0, lemak: 0, karbo: 0
  });

  // isi dropdown <select> dari FOOD_DB
  if (foodSelect && typeof FOOD_DB !== 'undefined') {
    foodSelect.innerHTML = '';
    Object.keys(FOOD_DB).forEach(nama => {
      const opt = document.createElement('option');
      opt.value = nama;
      opt.textContent = nama;
      foodSelect.appendChild(opt);
    });
  }

  function updateProgress(totals) {
    const curKal = Math.round(totals.energi);
    const curPro = parseFloat(totals.protein.toFixed(1));
    const curLem = parseFloat(totals.lemak.toFixed(1));
    const curKar = parseFloat(totals.karbo.toFixed(1));

    const tgtKal = giziTarget.tdee    || 0;
    const tgtPro = giziTarget.protein || 0;
    const tgtLem = giziTarget.lemak   || 0;
    const tgtKar = giziTarget.karbo   || 0;

    if (progressKaloriEl)
      progressKaloriEl.textContent  = `${curKal} / ${tgtKal} kkal`;
    if (progressProteinEl)
      progressProteinEl.textContent = `${curPro} / ${tgtPro} g`;
    if (progressLemakEl)
      progressLemakEl.textContent   = `${curLem} / ${tgtLem} g`;
    if (progressKarboEl)
      progressKarboEl.textContent   = `${curKar} / ${tgtKar} g`;
  }

  function renderAsupan() {
    if (!tabelBody) return;

    const list = loadJSON(STORAGE_ASUPAN_KEY, []);
    tabelBody.innerHTML = '';

    let sumGram = 0,
        sumEnergi = 0,
        sumKarbo = 0,
        sumGula = 0,
        sumSerat = 0,
        sumProtein = 0,
        sumLemak = 0;

    list.forEach((item, index) => {
      const tr = document.createElement('tr');

      const tdNama   = document.createElement('td');
      const tdGram   = document.createElement('td');
      const tdEnergi = document.createElement('td');
      const tdKarbo  = document.createElement('td');
      const tdGula   = document.createElement('td');
      const tdSerat  = document.createElement('td');
      const tdProt   = document.createElement('td');
      const tdLemak  = document.createElement('td');
      const tdAksi   = document.createElement('td');

      const karbo   = item.karbo   ?? 0;
      const gula    = item.gula    ?? 0;
      const serat   = item.serat   ?? 0;
      const energi  = item.energi  ?? 0;
      const protein = item.protein ?? 0;
      const lemak   = item.lemak   ?? 0;

      tdNama.textContent   = item.nama;
      tdGram.textContent   = (item.gram ?? 0).toFixed(0);
      tdEnergi.textContent = energi.toFixed(1);
      tdKarbo.textContent  = karbo.toFixed(1);
      tdGula.textContent   = gula.toFixed(1);
      tdSerat.textContent  = serat.toFixed(1);
      tdProt.textContent   = protein.toFixed(1);
      tdLemak.textContent  = lemak.toFixed(1);

      const del = document.createElement('button');
      del.textContent = 'Hapus';
      del.className   = 'delete-btn';
      del.addEventListener('click', () => {
        const cur = loadJSON(STORAGE_ASUPAN_KEY, []);
        cur.splice(index, 1);
        saveJSON(STORAGE_ASUPAN_KEY, cur);
        renderAsupan();
      });
      tdAksi.appendChild(del);

      tr.append(tdNama, tdGram, tdEnergi, tdKarbo,
                tdGula, tdSerat, tdProt, tdLemak, tdAksi);
      tabelBody.appendChild(tr);

      sumGram    += item.gram   ?? 0;
      sumEnergi  += energi;
      sumKarbo   += karbo;
      sumGula    += gula;
      sumSerat   += serat;
      sumProtein += protein;
      sumLemak   += lemak;
    });

    if (list.length === 0) {
      const trEmpty = document.createElement('tr');
      const tdEmpty = document.createElement('td');
      tdEmpty.colSpan = 9;
      tdEmpty.textContent = 'Belum ada asupan yang dicatat.';
      tdEmpty.style.fontSize = '0.8rem';
      tdEmpty.style.color = '#6b7280';
      trEmpty.appendChild(tdEmpty);
      tabelBody.appendChild(trEmpty);
    }

    if (totalGramEl2)   totalGramEl2.textContent   = sumGram.toFixed(0);
    if (totalEnergiEl)  totalEnergiEl.textContent  = sumEnergi.toFixed(1);
    if (totalKarboEl)   totalKarboEl.textContent   = sumKarbo.toFixed(1);
    if (totalGulaEl)    totalGulaEl.textContent    = sumGula.toFixed(1);
    if (totalSeratEl)   totalSeratEl.textContent   = sumSerat.toFixed(1);
    if (totalProteinEl) totalProteinEl.textContent = sumProtein.toFixed(1);
    if (totalLemakEl)   totalLemakEl.textContent   = sumLemak.toFixed(1);

    updateProgress({
      energi: sumEnergi,
      protein: sumProtein,
      lemak: sumLemak,
      karbo: sumKarbo
    });
  }

  if (btnTambahAsupan && foodSelect && gramInput && typeof FOOD_DB !== 'undefined') {
    btnTambahAsupan.addEventListener('click', () => {
      const nama = foodSelect.value;
      const gram = parseFloat(gramInput.value);

      if (!nama || !FOOD_DB[nama] || !gram || gram <= 0) {
        alert('Pilih makanan dan isi jumlah gram dengan benar.');
        return;
      }

      const komposisi = FOOD_DB[nama]; // per 100 g
      const faktor = gram / 100;

      const item = {
        nama,
        gram,
        energi:  (komposisi.energi  ?? 0) * faktor,
        karbo:   (komposisi.karbo   ?? 0) * faktor,
        gula:    (komposisi.gula    ?? 0) * faktor,
        serat:   (komposisi.serat   ?? 0) * faktor,
        protein: (komposisi.protein ?? 0) * faktor,
        lemak:   (komposisi.lemak   ?? 0) * faktor
      };

      const list = loadJSON(STORAGE_ASUPAN_KEY, []);
      list.push(item);
      saveJSON(STORAGE_ASUPAN_KEY, list);

      gramInput.value = '';
      renderAsupan();
    });
  }

  if (btnResetAsupan) {
    btnResetAsupan.addEventListener('click', () => {
      if (confirm('Hapus semua data asupan hari ini?')) {
        saveJSON(STORAGE_ASUPAN_KEY, []);
        renderAsupan();
      }
    });
  }

  if (tabelBody) {
    renderAsupan();
  }

  /* =========================================================
     3. CUSTOM SELECT MAKANAN (pendek & scroll)
  ========================================================= */
  const dropdown = document.getElementById('dropdownMakanan');
  const selected = document.getElementById('selectedMakanan');

  if (dropdown && selected && foodSelect && typeof FOOD_DB !== 'undefined') {
    const makananList = Object.keys(FOOD_DB);

    // isi item dropdown
    dropdown.innerHTML = makananList
      .map(mkn => `<div data-value="${mkn}">${mkn}</div>`)
      .join("");

    // tampilan awal
    selected.textContent = 'Pilih makanan...';

    // buka / tutup dropdown
    selected.addEventListener('click', () => {
      dropdown.classList.toggle('select-hide');
    });

    // pilih salah satu
    dropdown.querySelectorAll('div').forEach(item => {
      item.addEventListener('click', () => {
        const val = item.dataset.value;
        selected.textContent = item.textContent;
        selected.dataset.value = val;
        dropdown.classList.add('select-hide');

        // sinkron ke <select> hidden (dipakai logika lama)
        foodSelect.value = val;
      });
    });

    // klik di luar → tutup dropdown
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.custom-select')) {
        dropdown.classList.add('select-hide');
      }
    });
  }

});


