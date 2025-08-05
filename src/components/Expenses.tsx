import React, { useState, useMemo } from 'react';
import { TripData, Expense, Traveler, ExpenseCategory, PaymentMethod, SettledDebt } from '../types';
import { EXPENSE_CATEGORIES, PlusIcon, TrashIcon, PencilIcon } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Helper to handle base64 image conversion
const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

// Expense Form Component
const ExpenseForm: React.FC<{
    expense: Expense | null;
    travelers: Traveler[];
    onClose: () => void;
    onSave: (expense: Expense) => void;
}> = ({ expense, travelers, onClose, onSave }) => {
    const [description, setDescription] = useState(expense?.description || '');
    const [amount, setAmount] = useState(expense?.amount || '');
    const [payerId, setPayerId] = useState(expense?.payerId || travelers[0]?.id || '');
    const [category, setCategory] = useState<ExpenseCategory>(expense?.category || ExpenseCategory.FOOD);
    const [method, setMethod] = useState<PaymentMethod | undefined>(expense?.method);
    const [date, setDate] = useState(expense?.date || new Date().toISOString().split('T')[0]);
    const [image, setImage] = useState<string | undefined>(expense?.imageUrl);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const base64 = await toBase64(e.target.files[0]);
            setImage(base64);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            id: expense?.id || `expense-${Date.now()}`,
            description,
            amount: parseFloat(amount as string),
            payerId,
            category,
            method,
            date,
            imageUrl: image,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-30 flex items-center justify-center p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <h3 className="text-lg font-medium text-white">{expense ? 'Editar Gasto' : 'Añadir Gasto'}</h3>
                        <div className="mt-4 grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-4">
                            <div className="sm:col-span-2">
                                <input type="text" value={description} onChange={e => setDescription(e.target.value)} placeholder="Descripción del gasto" className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm" required/>
                            </div>
                            <div>
                                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Monto" step="0.01" className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm" required/>
                            </div>
                            <div>
                                <select value={payerId} onChange={e => setPayerId(e.target.value)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm" required>
                                    <option value="" disabled>¿Quién pagó?</option>
                                    {travelers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <select value={category} onChange={e => setCategory(e.target.value as ExpenseCategory)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm">
                                    {EXPENSE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <select value={method || ''} onChange={e => setMethod(e.target.value as PaymentMethod)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm">
                                    <option value="">Método de pago</option>
                                    {Object.values(PaymentMethod).map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                            <div className="sm:col-span-2">
                                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm" required/>
                            </div>
                             <div className="sm:col-span-2">
                                <label className="block text-sm font-medium text-slate-300">Foto (opcional)</label>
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

// Traveler Manager Component
const TravelerManager: React.FC<{
    travelers: Traveler[];
    onClose: () => void;
    onSave: (travelers: Traveler[]) => void;
}> = ({ travelers, onClose, onSave }) => {
    const [localTravelers, setLocalTravelers] = useState(travelers);
    const [newTravelerName, setNewTravelerName] = useState('');

    const addTraveler = () => {
        if(newTravelerName.trim()) {
            setLocalTravelers([...localTravelers, {id: `traveler-${Date.now()}`, name: newTravelerName.trim()}]);
            setNewTravelerName('');
        }
    };

    const removeTraveler = (id: string) => {
        if (localTravelers.length > 1) {
            setLocalTravelers(localTravelers.filter(t => t.id !== id));
        } else {
            alert("Debe haber al menos un viajero.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-30 flex items-center justify-center p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
                <div className="p-6">
                    <h3 className="text-lg font-medium leading-6 text-white">Gestionar Viajeros</h3>
                    <div className="mt-4 space-y-3">
                        {localTravelers.map(t => (
                            <div key={t.id} className="flex items-center justify-between bg-gray-700 p-2 rounded-md">
                               <span className="text-slate-200">{t.name}</span>
                               <button onClick={() => removeTraveler(t.id)} className="text-red-500 hover:text-red-400"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex gap-2">
                        <input type="text" value={newTravelerName} onChange={e => setNewTravelerName(e.target.value)} placeholder="Nombre del viajero" className="flex-grow bg-gray-700 border-gray-600 text-white rounded-md shadow-sm"/>
                        <button onClick={addTraveler} className="bg-teal-500 text-white px-4 py-2 rounded-md hover:bg-teal-600">Añadir</button>
                    </div>
                </div>
                <div className="bg-gray-900/50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-lg">
                    <button onClick={() => onSave(localTravelers)} className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-teal-500 text-base font-medium text-white hover:bg-teal-600 sm:ml-3 sm:w-auto sm:text-sm">Guardar Cambios</button>
                    <button onClick={onClose} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-gray-700 text-base font-medium text-slate-200 hover:bg-gray-600 sm:mt-0 sm:w-auto sm:text-sm">Cerrar</button>
                </div>
            </div>
        </div>
    );
};


const Expenses: React.FC<{ tripData: TripData, setTripData: (data: TripData) => void }> = ({ tripData, setTripData }) => {
    const [expenseModalOpen, setExpenseModalOpen] = useState(false);
    const [travelerModalOpen, setTravelerModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

    const { totalSpent, spentPerPerson, chartData, settledDebts } = useMemo(() => {
        const total = tripData.expenses.reduce((sum, e) => sum + e.amount, 0);
        const numTravelers = tripData.travelers.length;
        const equalShare = numTravelers > 0 ? total / numTravelers : 0;
        
        const balances = new Map<string, number>();
        tripData.travelers.forEach(t => balances.set(t.id, 0));
        tripData.expenses.forEach(e => {
            balances.set(e.payerId, (balances.get(e.payerId) || 0) + e.amount);
        });

        const spentPerPerson = tripData.travelers.map(t => ({
            name: t.name,
            spent: balances.get(t.id) || 0,
        }));
        
        const categoryTotals = new Map<ExpenseCategory, number>();
        tripData.expenses.forEach(e => {
            categoryTotals.set(e.category, (categoryTotals.get(e.category) || 0) + e.amount);
        });
        const chartData = Array.from(categoryTotals.entries()).map(([name, value]) => ({ name, value }));
        
        const finalBalances = new Map<string, number>();
        tripData.travelers.forEach(t => {
            finalBalances.set(t.id, (balances.get(t.id) || 0) - equalShare);
        });
        
        const debtors: {id: string, amount: number}[] = [];
        const creditors: {id: string, amount: number}[] = [];
        finalBalances.forEach((amount, id) => {
            if (amount < -0.01) debtors.push({ id, amount: -amount });
            if (amount > 0.01) creditors.push({ id, amount });
        });
        
        debtors.sort((a,b) => b.amount - a.amount);
        creditors.sort((a,b) => b.amount - a.amount);

        const settledDebts: SettledDebt[] = [];
        let i = 0, j = 0;
        while (i < debtors.length && j < creditors.length) {
            const debt = debtors[i];
            const credit = creditors[j];
            const amountToSettle = Math.min(debt.amount, credit.amount);
            
            settledDebts.push({
                from: tripData.travelers.find(t=>t.id === debt.id)?.name || 'Unknown',
                to: tripData.travelers.find(t=>t.id === credit.id)?.name || 'Unknown',
                amount: amountToSettle
            });

            debt.amount -= amountToSettle;
            credit.amount -= amountToSettle;
            
            if (debt.amount < 0.01) i++;
            if (credit.amount < 0.01) j++;
        }

        return { totalSpent: total, spentPerPerson, chartData, settledDebts };

    }, [tripData.expenses, tripData.travelers]);

    const handleSaveExpense = (expense: Expense) => {
        const expenses = [...tripData.expenses];
        const index = expenses.findIndex(e => e.id === expense.id);
        if (index > -1) {
            expenses[index] = expense;
        } else {
            expenses.push(expense);
        }
        setTripData({ ...tripData, expenses: expenses.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()) });
    };

    const handleDeleteExpense = (id: string) => {
        if (window.confirm("¿Seguro que quieres eliminar este gasto?")) {
            setTripData({ ...tripData, expenses: tripData.expenses.filter(e => e.id !== id) });
        }
    };
    
    const handleSaveTravelers = (travelers: Traveler[]) => {
        setTripData({...tripData, travelers});
        setTravelerModalOpen(false);
    };

    const formatCurrency = (amount: number) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(amount);

    return (
        <div className="space-y-6">
            {expenseModalOpen && <ExpenseForm expense={editingExpense} travelers={tripData.travelers} onClose={() => { setExpenseModalOpen(false); setEditingExpense(null); }} onSave={handleSaveExpense} />}
            {travelerModalOpen && <TravelerManager travelers={tripData.travelers} onClose={() => setTravelerModalOpen(false)} onSave={handleSaveTravelers} />}
            
            <div className="mb-6">
                <button onClick={() => { setEditingExpense(null); setExpenseModalOpen(true); }} className="w-full flex items-center justify-center gap-2 bg-teal-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-teal-600 transition-transform transform hover:scale-105">
                    <PlusIcon className="w-6 h-6" />
                    Añadir Nuevo Gasto
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-lg font-semibold mb-1 text-slate-200">Gasto Total</h3>
                    <p className="text-4xl font-bold text-teal-400">{formatCurrency(totalSpent)}</p>
                </div>
                <div className="md:col-span-2 bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-lg font-semibold mb-2 text-slate-200">Gastado por persona</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {spentPerPerson.map(p => (
                            <div key={p.name}>
                                <p className="font-semibold text-slate-200">{p.name}</p>
                                <p className="text-slate-400">{formatCurrency(p.spent)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-lg font-semibold mb-4 text-slate-200">Gastos por Categoría</h3>
                     {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                                <XAxis dataKey="name" tick={{fontSize: 12, fill: '#94a3b8'}}/>
                                <YAxis tickFormatter={(value) => `${value}€`} tick={{fontSize: 12, fill: '#94a3b8'}} />
                                <Tooltip
                                    cursor={{fill: 'rgba(14, 165, 233, 0.1)'}}
                                    contentStyle={{backgroundColor: '#1f2937', border: '1px solid #334155', color: '#cbd5e1'}}
                                    labelStyle={{color: '#f1f5f9'}}
                                    formatter={(value: number) => [formatCurrency(value), "Total"]}
                                />
                                <Legend wrapperStyle={{fontSize: "14px", color: '#d1d5db'}}/>
                                <Bar dataKey="value" name="Gastos" fill="#2dd4bf" />
                            </BarChart>
                        </ResponsiveContainer>
                     ) : (
                         <div className="h-[300px] flex items-center justify-center text-slate-500">No hay datos de gastos para mostrar.</div>
                     )}
                </div>
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-lg font-semibold mb-4 text-slate-200">Balance: Quién debe a quién</h3>
                    {settledDebts.length > 0 ? (
                        <ul className="space-y-3">
                            {settledDebts.map((debt, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-300">
                                    <span className="font-semibold text-red-400">{debt.from}</span>
                                    <span>→</span>
                                    <span className="font-semibold text-green-400">{debt.to}</span>
                                    <span className="ml-auto font-bold text-white">{formatCurrency(debt.amount)}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="h-[300px] flex items-center justify-center text-slate-500">Todos los gastos están saldados.</div>
                    )}
                </div>
            </div>

            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-white">Lista de Gastos</h2>
                    <button onClick={() => setTravelerModalOpen(true)} className="bg-slate-700 text-slate-200 font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-slate-600 transition">Viajeros</button>
                </div>
                <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                    <ul className="divide-y divide-gray-700">
                        {tripData.expenses.map(exp => (
                            <li key={exp.id} className="p-4 hover:bg-gray-700/50">
                                <div className="flex items-center gap-4">
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="font-semibold text-slate-100">{exp.description}</p>
                                                <p className="text-sm text-slate-400">{new Date(exp.date + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })} · {tripData.travelers.find(t=>t.id === exp.payerId)?.name} · {exp.category}</p>
                                            </div>
                                            <p className="font-bold text-lg text-white">{formatCurrency(exp.amount)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <button onClick={() => { setEditingExpense(exp); setExpenseModalOpen(true); }} className="text-slate-400 hover:text-teal-400"><PencilIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDeleteExpense(exp.id)} className="text-slate-400 hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                    </div>
                                </div>
                                {exp.imageUrl && <img src={exp.imageUrl} alt={exp.description} className="mt-3 rounded-md max-h-48 w-auto"/>}
                            </li>
                        ))}
                    </ul>
                     {tripData.expenses.length === 0 && (
                        <div className="text-center py-10 text-slate-500">No se han añadido gastos.</div>
                     )}
                </div>
            </div>
        </div>
    );
};

export default Expenses;
