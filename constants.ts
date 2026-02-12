import { 
  Code, 
  Search, 
  ShoppingCart, 
  Palette, 
  ShieldCheck, 
  Zap, 
  Users, 
  Layout, 
  MessageSquare, 
  Target 
} from 'lucide-react';
import { NavItem, Service, Feature, Project, Testimonial, ProcessStep, PricingPlan } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
];

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Fast, responsive, conversion-focused websites built with modern frameworks.',
    icon: Code,
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Data-driven SEO strategies to improve rankings and increase organic visibility.',
    icon: Search,
  },
  {
    id: 'ecommerce',
    title: 'eCommerce Development',
    description: 'Scalable online stores built for sales, growth, and seamless user experiences.',
    icon: ShoppingCart,
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Clean, intuitive designs that users enjoy, ensuring high engagement and trust.',
    icon: Palette,
  },
  {
    id: 'support',
    title: 'Maintenance & Support',
    description: 'Ongoing updates, security patches, and performance monitoring for peace of mind.',
    icon: ShieldCheck,
  },
];

export const FEATURES: Feature[] = [
  {
    id: 'business-first',
    title: 'Business-first approach',
    description: 'We align technology with your business goals for maximum ROI.',
    icon: Target,
  },
  {
    id: 'clean-code',
    title: 'Clean & Scalable Code',
    description: 'Future-proof solutions that grow as your business expands.',
    icon: Code,
  },
  {
    id: 'communication',
    title: 'Transparent Communication',
    description: 'No jargon. Just clear updates and honest collaboration.',
    icon: MessageSquare,
  },
  {
    id: 'on-time',
    title: 'On-time Delivery',
    description: 'We respect deadlines and launch your projects when promised.',
    icon: Zap,
  },
  {
    id: 'support-mindset',
    title: 'Long-term Support',
    description: 'We build relationships, not just websites. We are here to stay.',
    icon: Users,
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'FinTech Dashboard',
    description: 'A comprehensive financial analytics platform for enterprise clients.',
    category: 'Website',
    image: 'https://picsum.photos/600/400?random=1',
    tech: ['React', 'D3.js', 'Node.js'],
  },
  {
    id: '2',
    title: 'Luxe E-Commerce',
    description: 'High-end fashion retailer store with 3D product visualization.',
    category: 'eCommerce',
    image: 'https://picsum.photos/600/400?random=2',
    tech: ['Shopify', 'WebGL', 'Tailwind'],
  },
  {
    id: '3',
    title: 'EcoTravel SEO',
    description: '200% traffic increase for a sustainable travel agency through technical SEO.',
    category: 'SEO',
    image: 'https://picsum.photos/600/400?random=3',
    tech: ['Next.js', 'Schema', 'Analytics'],
  },
  {
    id: '4',
    title: 'HealthCare Portal',
    description: 'Secure patient management system with intuitive UX.',
    category: 'Website',
    image: 'https://picsum.photos/600/400?random=4',
    tech: ['TypeScript', 'AWS', 'Security'],
  },
  {
    id: '5',
    title: 'Urban Realty',
    description: 'Real estate listing platform with map integration.',
    category: 'Website',
    image: 'https://picsum.photos/600/400?random=5',
    tech: ['React', 'Google Maps', 'Firebase'],
  },
  {
    id: '6',
    title: 'Organic Market',
    description: 'Direct-to-consumer grocery store with subscription models.',
    category: 'eCommerce',
    image: 'https://picsum.photos/600/400?random=6',
    tech: ['WooCommerce', 'PHP', 'Stripe'],
  },
  {
    id: '7',
    title: 'TechBlog Growth',
    description: 'SEO audit and content strategy implementation for a tech publisher.',
    category: 'SEO',
    image: 'https://picsum.photos/600/400?random=7',
    tech: ['Ahrefs', 'Semrush', 'Content'],
  },
  {
    id: '8',
    title: 'Corporate Portfolio',
    description: 'Minimalist corporate identity website for a law firm.',
    category: 'Website',
    image: 'https://picsum.photos/600/400?random=8',
    tech: ['Next.js', 'Tailwind', 'Framer'],
  },
  {
    id: '9',
    title: 'Sneaker Drop',
    description: 'High-traffic landing page for exclusive sneaker releases.',
    category: 'eCommerce',
    image: 'https://picsum.photos/600/400?random=9',
    tech: ['Shopify Plus', 'React', 'Redis'],
  },
  {
    id: '10',
    title: 'Local Dentist SEO',
    description: 'GMB optimization and local citation campaign.',
    category: 'SEO',
    image: 'https://picsum.photos/600/400?random=10',
    tech: ['Google Business', 'Local SEO'],
  },
  {
    id: '11',
    title: 'EduLearn Platform',
    description: 'Online learning management system for schools.',
    category: 'Website',
    image: 'https://picsum.photos/600/400?random=11',
    tech: ['Vue.js', 'Laravel', 'MySQL'],
  },
  {
    id: '12',
    title: 'Gadget Store',
    description: 'Electronics retailer with advanced filtering and comparison.',
    category: 'eCommerce',
    image: 'https://picsum.photos/600/400?random=12',
    tech: ['Magento', 'ElasticSearch'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'TechFlow Solutions',
    content: 'Ishu Technology transformed our online presence. The new site is faster, looks amazing, and our leads have doubled in just two months.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Founder',
    company: 'Urban Styles',
    content: 'Their team is professional, responsive, and truly skilled. They didn’t just build a store; they built a growth engine for our brand.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Marketing Director',
    company: 'GreenEarth Co',
    content: 'Finally, an agency that understands SEO and UX together. Highly recommend Ishu for anyone serious about digital growth.',
    rating: 5,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: 'Discovery & Planning',
    description: 'We dive deep into your goals, audience, and market to create a strategic roadmap.',
  },
  {
    id: 2,
    title: 'Design & Prototyping',
    description: 'Visualizing the solution with wireframes and high-fidelity designs for your approval.',
  },
  {
    id: 3,
    title: 'Development',
    description: 'Writing clean, efficient code to bring the designs to life with robust functionality.',
  },
  {
    id: 4,
    title: 'Testing & Launch',
    description: 'Rigorous QA testing across devices followed by a smooth, managed deployment.',
  },
  {
    id: 5,
    title: 'Support & Growth',
    description: 'Continuous monitoring, updates, and optimization to ensure long-term success.',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'seo',
    title: 'Only SEO',
    price: '6k',
    description: 'Boost your organic traffic and visibility with data-driven strategies.',
    features: ['Comprehensive Audit', 'Keyword Research', 'On-Page Optimization', 'Monthly Reporting'],
  },
  {
    id: 'web',
    title: 'Website Development',
    price: '10k',
    description: 'A custom-built, responsive website tailored to your brand identity.',
    features: ['Custom Design', 'Mobile Responsive', 'CMS Integration', 'Basic SEO Setup', 'Speed Optimization'],
  },
  {
    id: 'popular',
    title: 'Website + SEO',
    price: '15k',
    description: 'The ultimate starter package to dominate your niche.',
    isPopular: true,
    features: ['Everything in Web Dev', 'Advanced SEO Strategy', 'Content Writing', '3 Months Support', 'Social Media Setup'],
  },
  {
    id: 'ecom',
    title: 'eCommerce + SEO',
    price: '25k',
    description: 'A high-conversion online store with a built-in growth engine.',
    features: ['Shopify/WooCommerce', 'Payment Gateway Setup', 'Product Schema', 'Conversion Optimization', 'Email Marketing Setup'],
  },
];