const API_KEY = 'ca2062256d9c28af6fda31a800b40012';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeather = async (query: string | { lat: number; lon: number }) => {
    let url = `${BASE_URL}?units=metric&appid=${API_KEY}`;

    if (typeof query === 'string') {
        url += `&q=${query}`;
    } else {
        url += `&lat=${query.lat}&lon=${query.lon}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error('Weather data not found');
    return response.json();
};