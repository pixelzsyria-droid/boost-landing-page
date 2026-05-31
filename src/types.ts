export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  tag: string;
  image: string;
  description: string;
  features: string[];
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  restaurantName: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
