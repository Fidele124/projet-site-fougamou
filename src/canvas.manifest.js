export const manifest = {
  screens: {
    scr_z1vvcg: { name: "Accueil", route: "/", position: { "x": 160, "y": 220 } },
    scr_73ukfg: { name: "À propos", route: "/a-propos", position: { "x": 1560, "y": 220 } },
    scr_a9cc5g: { name: "Gouvernance", route: "/gouvernance", position: { "x": 160, "y": 2200 } },
    scr_i31jn1: { name: "Profil du Maire", route: "/gouvernance/maire", position: { "x": 1560, "y": 2200 } },
    scr_q8jpap: { name: "Conseil Municipal", route: "/gouvernance/conseil", position: { "x": 2960, "y": 2200 } },
    scr_8wf3ps: { name: "Services", route: "/services", position: { "x": 160, "y": 4180 } },
    scr_eet24n: { name: "Tourisme", route: "/tourisme", position: { "x": 1560, "y": 4180 } },
    scr_uttr48: { name: "Investir", route: "/investir", position: { "x": 2960, "y": 4180 } },
    scr_jmtk5q: { name: "Actualités", route: "/actualites", position: { "x": 160, "y": 6160 } },
    scr_98fs45: { name: "Événements", route: "/evenements", position: { "x": 1560, "y": 6160 } },
    scr_wj3i70: { name: "Centre Documentaire", route: "/documentation", position: { "x": 160, "y": 8140 } },
    scr_9buivo: { name: "Galerie Média", route: "/galerie", position: { "x": 1560, "y": 8140 } },
    scr_g9nynk: { name: "Contact", route: "/contact", position: { "x": 2960, "y": 220 } },
    scr_qobngq: { name: "Admin · Tableau de bord", route: "/admin", position: { "x": 160, "y": 10120 } },
    scr_sqc4du: { name: "Admin · Actualités", route: "/admin/actualites", position: { "x": 1560, "y": 10120 } },
    scr_ajs03y: { name: "Admin · Événements", route: "/admin/evenements", position: { "x": 2960, "y": 10120 } },
    scr_z6nrki: { name: "Admin · Documents", route: "/admin/documents", position: { "x": 4360, "y": 10120 } },
    scr_nfaifm: { name: "Admin · Galerie", route: "/admin/galerie", position: { "x": 5760, "y": 10120 } }
  },
  sections: {
    sec_pmjkjp: { name: "Core Navigation", x: 0, y: 0, width: 4320, height: 1180 },
    sec_0n1d22: { name: "Governance Hierarchy", x: 0, y: 1980, width: 4320, height: 1180 },
    sec_b0e0kp: { name: "Services & Economy", x: 0, y: 3960, width: 4320, height: 1180 },
    sec_rl4maf: { name: "News & Events", x: 0, y: 5940, width: 2920, height: 1180 },
    sec_mb09m5: { name: "Resources & Media", x: 0, y: 7920, width: 2920, height: 1180 },
    sec_aizcqy: { name: "Admin Content Management", x: 0, y: 9900, width: 7120, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_pmjkjp", children: [
    { kind: "screen", id: "scr_z1vvcg" },
    { kind: "screen", id: "scr_73ukfg" },
    { kind: "screen", id: "scr_g9nynk" }]
  },
  { kind: "section", id: "sec_0n1d22", children: [
    { kind: "screen", id: "scr_a9cc5g" },
    { kind: "screen", id: "scr_i31jn1" },
    { kind: "screen", id: "scr_q8jpap" }]
  },
  { kind: "section", id: "sec_b0e0kp", children: [
    { kind: "screen", id: "scr_8wf3ps" },
    { kind: "screen", id: "scr_eet24n" },
    { kind: "screen", id: "scr_uttr48" }]
  },
  { kind: "section", id: "sec_rl4maf", children: [
    { kind: "screen", id: "scr_jmtk5q" },
    { kind: "screen", id: "scr_98fs45" }]
  },
  { kind: "section", id: "sec_mb09m5", children: [
    { kind: "screen", id: "scr_wj3i70" },
    { kind: "screen", id: "scr_9buivo" }]
  },
  { kind: "section", id: "sec_aizcqy", children: [
    { kind: "screen", id: "scr_qobngq" },
    { kind: "screen", id: "scr_sqc4du" },
    { kind: "screen", id: "scr_ajs03y" },
    { kind: "screen", id: "scr_z6nrki" },
    { kind: "screen", id: "scr_nfaifm" }]
  }]

};