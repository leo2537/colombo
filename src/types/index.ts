export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ServiceCard {
  title: string;
  description: string;
  image: string;
  href: string;
}

export interface ProjectCard {
  title: string;
  image: string;
  href: string;
}

export interface NewsPost {
  title: string;
  excerpt: string;
  image: string;
  href: string;
  date?: string;
}

export interface Location {
  name: string;
  address: string;
  email: string;
  phone: string;
  hours: { label: string; value: string }[];
}

export interface Stat {
  value: string;
  label: string;
}
