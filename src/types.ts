export enum PlanEventIcon {
  VUELO = 'Vuelo',
  HOTEL = 'Hotel',
  RESTAURANTE = 'Restaurante',
  ACTIVIDAD = 'Actividad',
  TRANSPORTE = 'Transporte',
  GENERICO = 'Genérico',
}

export interface PlanEvent {
  id: string;
  time: string; // e.g., "09:00"
  description: string;
  imageUrl?: string; // base64
  locationQuery?: string; // e.g. "Eiffel Tower, Paris"
  icon: PlanEventIcon;
}

export interface DailyPlan {
  date: string; // YYYY-MM-DD
  events: PlanEvent[];
}

export enum ExpenseCategory {
  FOOD = 'Comida',
  ACCOMMODATION = 'Alojamiento',
  ATTRACTIONS = 'Atracciones',
  TRANSPORT = 'Transporte',
  SHOPPING = 'Compras',
  OTHER = 'Otros',
}

export enum PaymentMethod {
  CASH = 'Efectivo',
  CARD = 'Tarjeta',
}

export interface Expense {
  id: string;
  description: string;
  payerId: string;
  category: ExpenseCategory;
  amount: number;
  method?: PaymentMethod;
  imageUrl?: string; // base64
  date: string; // YYYY-MM-DD
}

export interface Traveler {
  id: string;
  name: string;
}

export interface Idea {
  id: string;
  text: string;
  imageUrl?: string; // base64
  createdAt: string; // ISO string
}

export interface TripData {
  destination: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  plans: DailyPlan[];
  expenses: Expense[];
  travelers: Traveler[];
  ideas: Idea[];
}

export interface SettledDebt {
  from: string;
  to: string;
  amount: number;
}
