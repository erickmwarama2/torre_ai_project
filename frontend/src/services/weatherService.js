const API_BASE_URL = process.env.REACT_APP_API_URL;

/**
 * Fetches weather information for a specific city
 * @param {string} city - City ID or identifier
 * @returns {Promise<Object>}
 */
export const fetchWeather = async (city) => {
  try {
    const response = await fetch(`${API_BASE_URL}/weather?city=${city}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

/**
 * Sends a POST request to get advice based on weather data
 * @param {Object} weatherData - Weather response data
 * @returns {Promise<string>}
 */
export const getAdvice = async (weatherData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/advice`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(weatherData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching advice:', error);
    throw error;
  }
};

