import React, { useState, useRef } from 'react';
import { TripData } from '../types';
import Planning from './Planning';
import Expenses from './Expenses';
import Ideas from './Ideas';
import { CalendarIcon } from '../constants';

type Tab = 'planning' | 'expenses' | 'ideas';

interface DashboardProps {
  tripData: TripData;
  setTripData: (data: TripData) => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ tripData, setTripData, onExport, onImport, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('planning');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
    }
  };

  const getDaysLeft = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startDate = new Date(tripData.startDate);
    const diffTime = startDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays > 0) return `Faltan ${diffDays} día(s)`;
    
    const endDate = new Date(tripData.endDate);
    if (today >= startDate && today <= endDate) return "¡Estás de viaje!";

    return "Viaje finalizado";
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  };


  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 shadow-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white">{tripData.destination}</h1>
              <p className="text-slate-400 flex items-center gap-2 mt-1">
                <CalendarIcon className="w-4 h-4" />
                {formatDate(tripData.startDate)} - {formatDate(tripData.endDate)}
                <span className="hidden sm:inline-block mx-1">·</span>
                <span className="font-semibold text-teal-400">{getDaysLeft()}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".json" className="hidden" />
              <button onClick={handleImportClick} className="text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium py-2 px-3 rounded-md transition">Importar</button>
              <button onClick={onExport} className="text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium py-2 px-3 rounded-md transition">Exportar</button>
              <button onClick={onReset} className="text-sm bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-3 rounded-md transition">Resetear</button>
            </div>
          </div>
          {/* Tabs */}
          <div className="mt-4 border-b border-gray-700">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
              <TabButton name="Planning" tab="planning" activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="Gastos" tab="expenses" activeTab={activeTab} setActiveTab={setActiveTab} />
              <TabButton name="Ideas" tab="ideas" activeTab={activeTab} setActiveTab={setActiveTab} />
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="transition-opacity duration-300">
          {activeTab === 'planning' && <Planning tripData={tripData} setTripData={setTripData} />}
          {activeTab === 'expenses' && <Expenses tripData={tripData} setTripData={setTripData} />}
          {activeTab === 'ideas' && <Ideas tripData={tripData} setTripData={setTripData} />}
        </div>
      </main>
    </div>
  );
};

const TabButton: React.FC<{name: string, tab: Tab, activeTab: Tab, setActiveTab: (tab: Tab) => void}> = ({name, tab, activeTab, setActiveTab}) => (
    <button
        onClick={() => setActiveTab(tab)}
        className={`${
        activeTab === tab
            ? 'border-teal-400 text-teal-400'
            : 'border-transparent text-slate-400 hover:text-white hover:border-slate-500'
        } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 outline-none`}
    >
        {name}
    </button>
);


export default Dashboard;
