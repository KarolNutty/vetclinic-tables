export type BusinessType = 'veterinaria' | 'petshop' | 'cabeleireiro' | 'estetica' | 'outro';

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration?: string;
}

export interface PriceTable {
  id: string;
  name: string;
  businessType: BusinessType;
  services: ServiceItem[];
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
