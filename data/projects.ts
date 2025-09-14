export type Project = {
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  tech: string[];
  repo?: string;
  demo?: string;
  iframe?: string;
  image?: string;
  updatedAt: string;
};

// IMPORTANT: this must be an ARRAY (note the [ ... ])
export const PROJECTS: Project[] = [
  {
    slug: "nba-predictor",
    title: "NBA Game Outcome Predictor",
    blurb: "Binary classifier predicting home-team win. Baseline vs. fancy model.",
    tags: ["ai", "ml", "sports"],
    tech: ["Python", "scikit-learn", "pandas"],
    repo: "https://github.com/yourusername/nba-predictor",
    demo: "https://your-demo-link.com",
    iframe: "https://your-demo-link.com",
    image: "/og.png",
    updatedAt: "2025-09-09",
  },
];
