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
    blurb:
      "Binary classifier predicting NBA home-team wins. Includes baseline and advanced models with scikit-learn.",
    tags: ["ai", "ml", "sports"],
    tech: ["Python", "scikit-learn", "pandas"],
    repo: "https://github.com/edenmese/nba-outcome-prediction",
    demo: "https://your-demo-link.com",                // ← optional live demo link
    iframe: "https://your-demo-link.com",              // ← optional embedded demo
    image: "/og.png",                                  // make sure this file exists in /public
    updatedAt: "2025-09-09",
  },
];
