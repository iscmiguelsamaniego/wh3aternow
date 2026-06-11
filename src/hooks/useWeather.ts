import { useState, useEffect, useCallback } from 'react';
import { fetchWeather } from '../api/weatherService';

const cache: Record<string, { data: any; timestamp: number }> = {};

export const useWeather = (initialCity: string, cacheHours: number = 1) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const CACHE_DURATION = cacheHours * 60 * 60 * 1000;

    const refreshWeather = useCallback(async (newCity: string, force = false) => {
        const now = Date.now();
        const cityKey = newCity.toLowerCase();
        const cachedEntry = cache[cityKey];

        if (cachedEntry && !force) {
            const timeElapsed = now - cachedEntry.timestamp;

            if (timeElapsed < CACHE_DURATION) {
                const remainingMinutes = Math.round((CACHE_DURATION - timeElapsed) / 60000);
                console.log(`Datos en caché. Siguiente actualización disponible en ${remainingMinutes} min.`);

                setData(cachedEntry.data);
                setLoading(false);
                return;
            }
        }

        console.log("Obteniendo datos frescos de la API...");
        setLoading(true);
        setError(null);

        try {
            const res = await fetchWeather(newCity);
            setData(res);
            cache[cityKey] = { data: res, timestamp: now };
        } catch (err: any) {
            const msg = err instanceof Error ? err.message : "Error desconocido";
            console.error("Error en API:", msg);
            setError(msg);
        } finally {
            setLoading(false);
        }
    }, [CACHE_DURATION]);

    useEffect(() => {
        const cityKey = initialCity.toLowerCase();
        const cachedEntry = cache[cityKey];
        const now = Date.now();

        if (cachedEntry && (now - cachedEntry.timestamp < CACHE_DURATION)) {
            console.log("Cargando desde caché al montar, sin llamar a la API.");
            setData(cachedEntry.data);
            setLoading(false);
        } else {
            refreshWeather(initialCity);
        }
    }, [initialCity, refreshWeather, CACHE_DURATION]);

    return {
        data,
        loading,
        error,
        refreshWeather,
        clearError: () => setError(null)
    };
};