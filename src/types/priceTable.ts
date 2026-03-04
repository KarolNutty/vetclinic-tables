export type BusinessType = 'veterinaria' | 'petshop' | 'cabeleireiro' | 'estetica' | 'outro';

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
}

export interface PriceTable {
  id: string;
  name: string;
  services: ServiceItem[];
}

export interface Business {
  id: string;
  name: string;
  businessType: BusinessType;
  tables: PriceTable[];
  createdAt: Date;
}

export const businessTypeLabels: Record<BusinessType, string> = {
  veterinaria: 'Clínica Veterinária',
  petshop: 'Pet Shop',
  cabeleireiro: 'Cabeleireiro',
  estetica: 'Estética',
  outro: 'Outro',
};

export const businessTypeIcons: Record<BusinessType, string> = {
  veterinaria: '🐾',
  petshop: '🐶',
  cabeleireiro: '✂️',
  estetica: '💆',
  outro: '📋',
};
