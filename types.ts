
export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  postcode: string;
  serviceType: string;
  details: string;
}

export enum AppRoute {
  HOME = '/',
  QUOTE = '/quote'
}
