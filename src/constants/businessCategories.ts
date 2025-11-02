export const BUSINESS_CATEGORIES = [
  { value: "carpentry", label: "Carpentry" },
  { value: "window-cleaning", label: "Window Cleaning" },
  { value: "painting", label: "Painting & Decorating" },
  { value: "food-restaurant", label: "Restaurant / Café" },
  { value: "food-takeaway", label: "Takeaway / Fast Food" },
  { value: "music-lessons", label: "Music Lessons" },
  { value: "plumbing", label: "Plumbing" },
  { value: "electrical", label: "Electrical Services" },
  { value: "landscaping", label: "Landscaping & Gardening" },
  { value: "roofing", label: "Roofing" },
  { value: "cleaning", label: "Cleaning Services" },
  { value: "catering", label: "Catering" },
  { value: "bakery", label: "Bakery" },
  { value: "tutoring", label: "Tutoring / Education" },
  { value: "childcare", label: "Childcare / Daycare" },
  { value: "photography", label: "Photography" },
  { value: "graphic-design", label: "Graphic Design" },
  { value: "web-development", label: "Web Development" },
  { value: "accounting", label: "Accounting / Bookkeeping" },
  { value: "legal", label: "Legal Services" },
  { value: "real-estate", label: "Real Estate" },
  { value: "auto-repair", label: "Auto Repair" },
  { value: "hair-salon", label: "Hair Salon / Barber" },
  { value: "beauty", label: "Beauty & Spa" },
  { value: "fitness", label: "Fitness / Personal Training" },
  { value: "counseling", label: "Counseling / Therapy" },
  { value: "healthcare", label: "Healthcare Services" },
  { value: "pet-services", label: "Pet Services" },
  { value: "event-planning", label: "Event Planning" },
  { value: "florist", label: "Florist" },
  { value: "retail", label: "Retail / Shop" },
  { value: "construction", label: "Construction" },
  { value: "hvac", label: "HVAC Services" },
  { value: "locksmith", label: "Locksmith" },
  { value: "moving", label: "Moving Services" },
  { value: "pest-control", label: "Pest Control" },
  { value: "security", label: "Security Services" },
  { value: "insurance", label: "Insurance" },
  { value: "consulting", label: "Business Consulting" },
  { value: "other", label: "Other" },
] as const;

export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number]["value"];

export function getCategoryLabel(value: string): string {
  const category = BUSINESS_CATEGORIES.find((cat) => cat.value === value);
  return category?.label || value;
}
