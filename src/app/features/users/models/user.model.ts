export interface User {
  id: string;
  email: string;
  name: string;
  cpf: string;
  phone: string;
  phoneType: PhoneType;
}

export type PhoneType = 'CELULAR' | 'RESIDENCIAL' | 'COMERCIAL';
export const PHONE_TYPE_OPTIONS: { value: PhoneType; label: string }[] = [
  { value: 'CELULAR', label: 'Celular' },
  { value: 'RESIDENCIAL', label: 'Residencial' },
  { value: 'COMERCIAL', label: 'Comercial' },
];
