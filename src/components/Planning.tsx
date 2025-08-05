import React, { useState, useMemo, useEffect } from 'react';
import { TripData, PlanEvent, PlanEventIcon, DailyPlan } from '../types';
import { ICONS, ICON_COLORS, TrashIcon, PlusIcon, PencilIcon } from '../constants';

// Helper to handle base64 image conversion
const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

// Modal Form Component defined inside Planning.tsx
const EventForm: React.FC<{
    event: PlanEvent | null;
    day: string;
    onClose: () => void;
    onSave: (event: PlanEvent) => void;
}> = ({ event, day, onClose, onSave }) => {
    const [time, setTime] = useState(event?.time || '09:00');
    const [description, setDescription] = useState(event?.description || '');
    const [locationQuery, setLocationQuery] = useState(event?.locationQuery || '');
    const [icon, setIcon] = useState<PlanEventIcon>(event?.icon || PlanEventIcon.GENERICO);
    const [image, setImage] = useState<string | undefined>(event?.imageUrl);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const base64 = await toBase64(e.target.files[0]);
            setImage(base64);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            id: event?.id || `event-${Date.now()}`,
            time,
            description,
            locationQuery,
            icon,
            imageUrl: image
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-30 flex items-center justify-center p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <h3 className="text-lg font-medium leading-6 text-white">{event ? 'Editar Evento' : 'Añadir Evento'}</h3>
                        <div className="mt-4 space-y-4">
                            <input type="time" value={time} onChange={e => setTime(e.target.value)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm" required/>
                            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Descripción" className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm" required rows={3}></textarea>
                            <input type="text" value={locationQuery} onChange={e => setLocationQuery(e.target.value)} placeholder="Buscar en Google Maps (ej: Torre Eiffel)" className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm"/>
                            <select value={icon} onChange={e => setIcon(e.target.value as PlanEventIcon)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm">
                                {Object.values(PlanEventIcon).map(ic => <option key={ic} value={ic}>{ic}</option>)}
                            </select>
                            <div>
                                <label className="block text-sm font-medium text-slate-300">Imagen (opcional)</label>
                                <input type="file" onChange={handleImageUpload} accept="image/*" className="mt-1 block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-500/10 file:text-teal-300 hover:file:bg-teal-500/20"/>
                                {image && <img src={image} alt="Preview" className="mt-2 rounded-md max-h-40"/>}
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-900/50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-lg">
                        <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-teal-500 text-base font-medium text-white hover:bg-teal-600 sm:ml-3 sm:w-auto sm:text-sm">Guardar</button>
                        <button type="button" onClick={onClose} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-gray-700 text-base font-medium text-slate-200 hover:bg-gray-600 sm:mt-0 sm:w-auto sm:text-sm">Cancelar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const Planning: React.FC<{ tripData: TripData, setTripData: (data: TripData) => void }> = ({ tripData, setTripData }) => {
    const tripDays = useMemo(() => {
        const days = [];
        let currentDate = new Date(tripData.startDate + 'T00:00:00');
        const endDate = new Date(tripData.endDate + 'T00:00:00');
        while (currentDate <= endDate) {
            days.push(currentDate.toISOString().split('T')[0]);
            currentDate.setDate(currentDate.getDate() + 1);
        }
        return days;
    }, [tripData.startDate, tripData.endDate]);

    const getTodayOrFirstDay = () => {
        const today = new Date().toISOString().split('T')[0];
        return tripDays.includes(today) ? today : tripDays[0];
    }
    
    const [selectedDay, setSelectedDay] = useState(getTodayOrFirstDay());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<PlanEvent | null>(null);

    useEffect(() => {
        setSelectedDay(getTodayOrFirstDay());
    }, [tripData.startDate]);


    const handleSaveEvent = (event: PlanEvent) => {
        const updatedPlans = [...tripData.plans];
        let dayPlan = updatedPlans.find(p => p.date === selectedDay);

        if (!dayPlan) {
            dayPlan = { date: selectedDay, events: [] };
            updatedPlans.push(dayPlan);
        }

        const eventIndex = dayPlan.events.findIndex(e => e.id === event.id);
        if (eventIndex > -1) {
            dayPlan.events[eventIndex] = event;
        } else {
            dayPlan.events.push(event);
        }
        
        dayPlan.events.sort((a, b) => a.time.localeCompare(b.time));

        setTripData({ ...tripData, plans: updatedPlans });
        setEditingEvent(null);
    };
    
    const handleDeleteEvent = (eventId: string) => {
        if (!window.confirm("¿Seguro que quieres eliminar este evento?")) return;

        const updatedPlans = tripData.plans.map(plan => {
            if (plan.date === selectedDay) {
                return { ...plan, events: plan.events.filter(e => e.id !== eventId) };
            }
            return plan;
        }).filter(plan => plan.events.length > 0);

        setTripData({ ...tripData, plans: updatedPlans });
    };

    const dailyPlan = tripData.plans.find(p => p.date === selectedDay);

    return (
        <div>
            {isModalOpen && <EventForm event={editingEvent} day={selectedDay} onClose={() => { setIsModalOpen(false); setEditingEvent(null); }} onSave={handleSaveEvent} />}
            
            <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3 text-white">Días del viaje</h2>
                <div className="flex space-x-2 overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                    {tripDays.map(day => (
                        <button
                            key={day}
                            onClick={() => setSelectedDay(day)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap ${selectedDay === day ? 'bg-teal-500 text-white shadow-md' : 'bg-gray-800 hover:bg-gray-700 text-slate-300'}`}
                        >
                            {new Date(day + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-white">
                        Planning para el {new Date(selectedDay + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </h2>
                    <button onClick={() => { setEditingEvent(null); setIsModalOpen(true); }} className="flex items-center gap-2 bg-teal-500 text-white font-semibold px-4 py-2 rounded-lg shadow hover:bg-teal-600 transition">
                        <PlusIcon className="w-5 h-5" />
                        Añadir
                    </button>
                </div>

                {dailyPlan && dailyPlan.events.length > 0 ? (
                    <div className="space-y-4">
                        {dailyPlan.events.map(event => (
                            <div key={event.id} className={`p-4 rounded-lg bg-gray-800 shadow-lg border-l-4 ${ICON_COLORS[event.icon].split(' ')[2]}`}>
                                <div className="flex items-start gap-4">
                                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${ICON_COLORS[event.icon]}`}>
                                        {ICONS[event.icon]}
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-center">
                                            <p className="font-bold text-white text-lg">{event.time}</p>
                                            <div className="flex items-center gap-2">
                                                <button onClick={() => { setEditingEvent(event); setIsModalOpen(true); }} className="text-slate-400 hover:text-teal-400"><PencilIcon className="w-5 h-5"/></button>
                                                <button onClick={() => handleDeleteEvent(event.id)} className="text-slate-400 hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                            </div>
                                        </div>
                                        <p className="text-slate-300 mt-1">{event.description}</p>
                                        {event.locationQuery && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.locationQuery)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-teal-400 hover:underline mt-1 inline-block">Ver ubicación</a>}
                                    </div>
                                </div>
                                {event.imageUrl && <img src={event.imageUrl} alt="Event" className="mt-4 rounded-lg max-h-60 w-full object-cover" />}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 px-4 bg-gray-800 rounded-lg shadow-lg">
                        <h3 className="text-lg font-medium text-white">No hay planes para este día.</h3>
                        <p className="text-slate-400 mt-1">¡Añade tu primer evento!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Planning;
