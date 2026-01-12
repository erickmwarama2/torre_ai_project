import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchWeather, getAdvice } from '../services/weatherService';
import './Weather.css';

const Weather = () => {
  const { cityId } = useParams();
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [advice, setAdvice] = useState('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [adviceError, setAdviceError] = useState(null);

  useEffect(() => {
    const loadWeather = async () => {
      if (!cityId) {
        setError('City ID is required');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const data = await fetchWeather(cityId);
        setWeather(data);
      } catch (err) {
        setError(err.message || 'Failed to load weather information');
        console.error('Error loading weather:', err);
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
  }, [cityId]);

  const handleBack = () => {
    navigate('/cities');
  };

  const handleGetAdvice = async () => {
    if (!weather) return;

    setLoadingAdvice(true);
    setAdviceError(null);
    try {
      const adviceData = await getAdvice(weather);
      // Handle different response formats - could be string or object with advice field
      const adviceText = adviceData.advice;
      setAdvice(adviceText);
    } catch (err) {
      setAdviceError(err.message || 'Failed to get advice');
      console.error('Error getting advice:', err);
    } finally {
      setLoadingAdvice(false);
    }
  };

  if (loading) {
    return (
      <div className="weather-container">
        <div className="loading">Loading weather information...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-container">
        <div className="error">Error: {error}</div>
        <button className="back-button" onClick={handleBack}>
          Back to Cities
        </button>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="weather-container">
        <div className="no-weather">No weather data available</div>
        <button className="back-button" onClick={handleBack}>
          Back to Cities
        </button>
      </div>
    );
  }

  return (
    <div className="weather-container">
      <button className="back-button" onClick={handleBack}>
        ← Back to Cities
      </button>

      <div className="weather-header">
        <h1>Weather Information</h1>
        {weather.city_name && (
          <h2 className="city-name">{weather.city_name}</h2>
        )}
      </div>

      <div className="advice-section">
        <button 
          className="advice-button" 
          onClick={handleGetAdvice}
          disabled={loadingAdvice || !weather}
        >
          {loadingAdvice ? 'Loading...' : 'Get Advice'}
        </button>
        
        {adviceError && (
          <div className="advice-error">Error: {adviceError}</div>
        )}
        
        {advice && (
          <div className="advice-content">
            <label htmlFor="advice-textarea" className="advice-label">Advice:</label>
            <textarea
              id="advice-textarea"
              className="advice-textarea"
              value={advice}
              readOnly
              rows={6}
            />
          </div>
        )}
      </div>

      <div className="weather-content">
        <pre className="weather-data">{JSON.stringify(weather, null, 2)}</pre>
      </div>
    </div>
  );
};

export default Weather;

