import React, { useState } from 'react';
import { useTripData } from './hooks/useTripData';
import Dashboard from './components/Dashboard';
import { TripData } from './types';
import { CalendarIcon } from './constants';

// WelcomeScreen component defined within App.tsx to keep it self-contained
const WelcomeScreen: React.FC<{ onTripStart: (data: TripData) => void }> = ({ onTripStart }) => {
    const [destination, setDestination] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (destination && startDate && endDate && new Date(startDate) <= new Date(endDate)) {
            const newTrip: TripData = {
                destination,
                startDate,
                endDate,
                plans: [],
                expenses: [],
                travelers: [{ id: `traveler-${Date.now()}`, name: 'Yo' }],
                ideas: [],
            };
            onTripStart(newTrip);
        } else {
            alert('Por favor, completa todos los campos. La fecha de inicio no puede ser posterior a la fecha de fin.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
            <div className="text-center max-w-lg w-full">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">Bienvenido a tu viaje</h1>
                <p className="text-slate-300 mb-10 text-lg">Organiza cada detalle de tu próxima aventura.</p>
                <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800 p-8 rounded-xl shadow-2xl">
                    <div>
                        <label htmlFor="destination" className="block text-sm font-medium text-slate-300 mb-2">Destino</label>
                        <input
                            id="destination"
                            type="text"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder="Ej: Tokio, Japón"
                            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
                            required
                        />
                    </div>
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label htmlFor="startDate" className="block text-sm font-medium text-slate-300 mb-2">Fecha de inicio</label>
                            <div className="relative">
                                <input
                                    id="startDate"
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-4 pr-10 py-3 text-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition appearance-none"
                                    required
                                />
                                <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <label htmlFor="endDate" className="block text-sm font-medium text-slate-300 mb-2">Fecha de fin</label>
                            <div className="relative">
                                <input
                                    id="endDate"
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-4 pr-10 py-3 text-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition appearance-none"
                                    required
                                />
                                <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105 shadow-lg"
                    >
                        Continuar
                    </button>
                </form>
            </div>
        </div>
    );
};


export default function App() {
    const { tripData, saveTripData, loading, exportData, importData, resetTrip } = useTripData();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900">
                <p className="text-xl text-slate-300">Cargando tu viaje...</p>
            </div>
        );
    }
    
    if (!tripData) {
        return <WelcomeScreen onTripStart={saveTripData} />;
    }

    return (
        <Dashboard
            tripData={tripData}
            setTripData={saveTripData}
            onExport={exportData}
            onImport={importData}
            onReset={resetTrip}
        />
    );
}
