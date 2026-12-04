export const THEME_IDS = ["romantique", "royal", "plage", "nuit"] as const;
export type ThemeId = (typeof THEME_IDS)[number];

export type Theme = {
  id: ThemeId;
  label: string;
  description: string;
  /** Couleurs utilisées par l'expérience du destinataire et la carte souvenir. */
  colors: {
    background: string;
    surface: string;
    accent: string;
    accentSoft: string;
    text: string;
  };
};

export const THEMES: Record<ThemeId, Theme> = {
  romantique: {
    id: "romantique",
    label: "Romantique rouge",
    description: "Velours rouge, lumière de bougie.",
    colors: {
      background: "#1a0609",
      surface: "#3a0c16",
      accent: "#c8102e",
      accentSoft: "#f3c6cd",
      text: "#fbf5ee",
    },
  },
  royal: {
    id: "royal",
    label: "Royal doré",
    description: "Noir profond et or ciselé.",
    colors: {
      background: "#0e0b0c",
      surface: "#1d1814",
      accent: "#c9a45c",
      accentSoft: "#efe0bd",
      text: "#fbf5ee",
    },
  },
  plage: {
    id: "plage",
    label: "Plage",
    description: "Sable chaud, coucher de soleil.",
    colors: {
      background: "#2a1a14",
      surface: "#4a2e22",
      accent: "#e8a27c",
      accentSoft: "#f7dccb",
      text: "#fff8f1",
    },
  },
  nuit: {
    id: "nuit",
    label: "Nuit étoilée",
    description: "Bleu nuit et éclats d'étoiles.",
    colors: {
      background: "#070b1c",
      surface: "#121a38",
      accent: "#d9c27a",
      accentSoft: "#c9d3f2",
      text: "#f4f6ff",
    },
  },
};
