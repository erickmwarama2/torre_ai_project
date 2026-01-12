const API_BASE_URL = process.env.REACT_APP_API_URL;

/**
 * Fetches a list of cities
 * @returns {Promise<{cities: Array}>}
 */
export const fetchCities = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/cities`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching cities:', error);
    throw error;
  }
};


