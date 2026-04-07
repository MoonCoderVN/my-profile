import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
export const getAI = () => new GoogleGenAI({ apiKey: apiKey ?? "" });

export const PROJECTS = [
  {
    id: 1,
    title: "The Monolith Bank",
    category: "Fintech",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    description: "A minimalist banking experience for high-net-worth individuals."
  },
  {
    id: 2,
    title: "Essence E-Commerce",
    category: "Lifestyle",
    year: "2024",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200",
    description: "Editorial-driven shopping experience for luxury goods."
  }
];

export const COMPETENCIES = [
  {
    title: "Product Architecture",
    description: "Defining the structural integrity of complex systems through rigorous wireframing and user flow mapping.",
    icon: "Layout",
    size: "large"
  },
  {
    title: "Visual Identity",
    description: "Crafting editorial design systems that bridge digital and print aesthetics.",
    icon: "Palette",
    size: "medium"
  },
  {
    title: "Development",
    description: "Clean, semantic HTML & CSS.",
    icon: "Code",
    size: "small"
  },
  {
    title: "Interaction",
    description: "Micro-interactions and motion.",
    icon: "Zap",
    size: "small",
    highlight: true
  }
];
