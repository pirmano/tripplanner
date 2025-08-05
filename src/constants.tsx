import React from 'react';
import { PlanEventIcon, ExpenseCategory } from './types';

export const ICONS: { [key in PlanEventIcon]: React.ReactNode } = {
  [PlanEventIcon.VUELO]: <PlaneIcon className="w-5 h-5" />,
  [PlanEventIcon.HOTEL]: <HotelIcon className="w-5 h-5" />,
  [PlanEventIcon.RESTAURANTE]: <RestaurantIcon className="w-5 h-5" />,
  [PlanEventIcon.ACTIVIDAD]: <ActivityIcon className="w-5 h-5" />,
  [PlanEventIcon.TRANSPORTE]: <TransportIcon className="w-5 h-5" />,
  [PlanEventIcon.GENERICO]: <GenericIcon className="w-5 h-5" />,
};

export const ICON_COLORS: { [key in PlanEventIcon]: string } = {
  [PlanEventIcon.VUELO]: 'bg-teal-900/70 text-teal-300 border-teal-500',
  [PlanEventIcon.HOTEL]: 'bg-purple-900/70 text-purple-300 border-purple-500',
  [PlanEventIcon.RESTAURANTE]: 'bg-orange-900/70 text-orange-300 border-orange-500',
  [PlanEventIcon.ACTIVIDAD]: 'bg-green-900/70 text-green-300 border-green-500',
  [PlanEventIcon.TRANSPORTE]: 'bg-yellow-900/70 text-yellow-300 border-yellow-500',
  [PlanEventIcon.GENERICO]: 'bg-slate-700 text-slate-300 border-slate-500',
};

export const EXPENSE_CATEGORIES = Object.values(ExpenseCategory);

// SVG Icon Components (Heroicons)

export function PlaneIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );
}

export function HotelIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V10a2 2 0 00-2-2H7a2 2 0 00-2 2v11m14 0H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2zM12 14v3m-4-6v3m8-3v3" />
    </svg>
  );
}

export function RestaurantIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5c0-1.02.422-1.94.9-2.648m-3.375 0c-.478.708-.9 1.628-.9 2.648V21m-4.125 0v-4.875c0-1.875.938-3.525 2.344-4.5s3.188-1.35 4.688-1.35s3.281.45 4.688 1.35s2.344 2.625 2.344 4.5V21M3 3h18v1.5H3V3z" />
    </svg>
  );
}

export function ActivityIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export function TransportIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H3" />
    </svg>
  );
}

export function GenericIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h14M5 12h14M5 19h14" />
    </svg>
  );
}

export function CalendarIcon({ className }: { className: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    );
}

export function TrashIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

export function PlusIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

export function PencilIcon({ className }: { className: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L14.732 6.232z" />
        </svg>
    );
}
