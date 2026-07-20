export const pricingFeatureGroups = [
  {
    category: "Learning",
    rows: [
      { label: "AI Teacher access", free: "Limited", pro: "Unlimited", premium: "Unlimited" },
      { label: "Subjects included", free: "1 subject", pro: "All subjects", premium: "All subjects" },
      { label: "Personalized study planner", free: false, pro: true, premium: true },
      { label: "Adaptive difficulty", free: false, pro: true, premium: true },
    ],
  },
  {
    category: "Practice",
    rows: [
      { label: "AI Chat doubt solving", free: "5 / day", pro: "Unlimited", premium: "Unlimited" },
      { label: "AI mock tests", free: false, pro: true, premium: true },
      { label: "Smart revision notes", free: false, pro: true, premium: true },
      { label: "Flashcards", free: false, pro: true, premium: true },
      { label: "Daily practice recommendations", free: "Basic", pro: "Full", premium: "Full" },
    ],
  },
  {
    category: "Voice & Speaking",
    rows: [
      { label: "AI Voice Tutor sessions", free: false, pro: false, premium: true },
      { label: "English Speaking program", free: false, pro: false, premium: true },
    ],
  },
  {
    category: "Insights & Support",
    rows: [
      { label: "Performance analytics", free: "Basic", pro: "Advanced", premium: "Advanced" },
      { label: "Progress tracking", free: true, pro: true, premium: true },
      { label: "Doubt resolution priority", free: "Standard", pro: "Standard", premium: "Priority" },
      { label: "Support", free: "Community", pro: "Email", premium: "Priority email" },
    ],
  },
];
