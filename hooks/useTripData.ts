
import { useState, useEffect, useCallback } from 'react';
import { TripData } from '../types';

const LOCAL_STORAGE_KEY = 'tripData';

export function useTripData() {
  const [tripData, setTripData] = useState<TripData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedData) {
        setTripData(JSON.parse(storedData));
      }
    } catch (error) {
      console.error("Failed to load trip data from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveTripData = useCallback((data: TripData | null) => {
    try {
      if (data) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
      } else {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
      setTripData(data);
    } catch (error) {
      console.error("Failed to save trip data to localStorage", error);
    }
  }, []);

  const exportData = useCallback(() => {
    if (!tripData) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(tripData, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = `trip-to-${tripData.destination.replace(/\s+/g, '-')}.json`;
    link.click();
  }, [tripData]);

  const importData = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const result = event.target?.result;
        if (typeof result === 'string') {
          const importedData = JSON.parse(result) as TripData;
          // Basic validation
          if (importedData.destination && importedData.startDate && importedData.endDate) {
            saveTripData(importedData);
          } else {
            alert("El archivo JSON no tiene el formato correcto.");
          }
        }
      } catch (error) {
        console.error("Failed to import data", error);
        alert("Error al importar el archivo. Asegúrate de que es un JSON válido.");
      }
    };
    reader.readAsText(file);
  };

  const resetTrip = useCallback(() => {
    if (window.confirm("¿Estás seguro de que quieres borrar todos los datos del viaje? Esta acción no se puede deshacer.")) {
      saveTripData(null);
    }
  }, [saveTripData]);

  return { tripData, saveTripData, loading, exportData, importData, resetTrip };
}