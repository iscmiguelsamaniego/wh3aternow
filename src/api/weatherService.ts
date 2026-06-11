const BACKEND_URL = 'YOUR_API_IP';

export const fetchWeather = async (city: string) => {
    const today = new Date().toISOString().split('T')[0];

    try {
        const response = await fetch(`${BACKEND_URL}/weather?city=${city}&date=${today}`);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Error al conectar con el servidor');
        }

        const data = await response.json();
        return {
            current: data.current,
            forecast: data.forecast
        };

    } catch (error) {
        throw error;
    }
};