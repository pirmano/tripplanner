import React, { useState } from 'react';
import { TripData, Idea } from '../types';
import { PlusIcon, TrashIcon } from '../constants';

const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

// Idea Form Component
const IdeaForm: React.FC<{ onAddIdea: (text: string, image?: string) => void }> = ({ onAddIdea }) => {
    const [text, setText] = useState('');
    const [image, setImage] = useState<string | undefined>();
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const base64 = await toBase64(e.target.files[0]);
            setImage(base64);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAddIdea(text, image);
            setText('');
            setImage(undefined);
            if(fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded-lg shadow-lg mb-6">
            <h3 className="text-lg font-semibold mb-2 text-white">Añadir nueva idea</h3>
            <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Escribe aquí tus ideas, recordatorios o lugares por visitar..."
                className="w-full border-slate-600 bg-slate-700 text-white rounded-md shadow-sm mb-2"
                rows={3}
                required
            />
             <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-500/10 file:text-teal-300 hover:file:bg-teal-500/20"
                />
                <button
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-teal-500 text-white font-semibold px-4 py-2 rounded-lg shadow hover:bg-teal-600 transition whitespace-nowrap"
                >
                    <PlusIcon className="w-5 h-5" />
                    Añadir Idea
                </button>
            </div>
            {image && <img src={image} alt="Preview" className="mt-4 rounded-md max-h-40"/>}
        </form>
    );
};


const Ideas: React.FC<{ tripData: TripData, setTripData: (data: TripData) => void }> = ({ tripData, setTripData }) => {
    
    const handleAddIdea = (text: string, imageUrl?: string) => {
        const newIdea: Idea = {
            id: `idea-${Date.now()}`,
            text,
            imageUrl,
            createdAt: new Date().toISOString()
        };
        const updatedIdeas = [newIdea, ...tripData.ideas];
        setTripData({ ...tripData, ideas: updatedIdeas });
    };

    const handleDeleteIdea = (id: string) => {
        if (window.confirm("¿Seguro que quieres eliminar esta idea?")) {
            setTripData({ ...tripData, ideas: tripData.ideas.filter(idea => idea.id !== id) });
        }
    };
    
    return (
        <div>
            <IdeaForm onAddIdea={handleAddIdea} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tripData.ideas.map(idea => (
                    <div key={idea.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
                        {idea.imageUrl && <img src={idea.imageUrl} alt="Idea" className="w-full h-48 object-cover"/>}
                        <div className="p-4 flex-grow flex flex-col">
                            <p className="text-slate-300 mb-4 flex-grow">{idea.text}</p>
                            <div className="flex justify-between items-center text-sm text-slate-500 mt-auto pt-4">
                                <span>{new Date(idea.createdAt).toLocaleString('es-ES')}</span>
                                <button onClick={() => handleDeleteIdea(idea.id)} className="text-slate-400 hover:text-red-500">
                                    <TrashIcon className="w-5 h-5"/>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {tripData.ideas.length === 0 && (
                <div className="text-center py-16 px-4 bg-gray-800 rounded-lg shadow-lg">
                    <h3 className="text-lg font-medium text-white">Tu tablón de ideas está vacío.</h3>
                    <p className="text-slate-400 mt-1">Añade notas, fotos o cualquier cosa que te inspire para tu viaje.</p>
                </div>
            )}
        </div>
    );
};

export default Ideas;
