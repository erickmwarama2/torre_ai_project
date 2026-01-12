import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { fetchCities } from '../services/cityService';
import './Cities.css';

const Cities = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [allCities, setAllCities] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0
  });

  const currentPage = parseInt(searchParams.get('page')) || 1;

  const handleCityClick = (city) => {
    // Navigate to weather page with city ID
    const cityId = city.city_name;
    navigate(`/weather/${cityId}`);
  };

  // Fetch all cities once on component mount
  useEffect(() => {
    const loadAllCities = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCities();
        const citiesData = data.cities || data || [];
        setAllCities(citiesData);
        
        const limit = 20;
        setPagination({
          page: 1,
          limit: limit,
          total: citiesData.length,
          totalPages: Math.ceil(citiesData.length / limit)
        });
      } catch (err) {
        setError(err.message || 'Failed to load cities');
        console.error('Error loading cities:', err);
      } finally {
        setLoading(false);
      }
    };

    loadAllCities();
  }, []);

  // Paginate cities in memory when page changes
  useEffect(() => {
    if (allCities.length === 0) return;

    const limit = 20;
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedCities = allCities.slice(startIndex, endIndex);
    
    setCities(paginatedCities);
    setPagination(prev => ({
      ...prev,
      page: currentPage
    }));
  }, [currentPage, allCities]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setSearchParams({ page: newPage.toString() });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };


  if (loading) {
    return (
      <div className="cities-container">
        <div className="loading">Loading cities...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cities-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="cities-container">
      <div className="cities-header">
        <h1>Cities</h1>
        <p className="cities-subtitle">
          Showing {cities.length} of {pagination.total} cities
        </p>
      </div>

      <div className="cities-list">
        {cities.length === 0 ? (
          <div className="no-cities">No cities found</div>
        ) : (
          <ul className="cities-list-items">
            {cities.map((city, index) => (
              <li 
                key={city.id || index} 
                className="city-item"
                onClick={() => handleCityClick(city)}
              >
                {city.city_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-button"
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            aria-label="Previous page"
          >
            Previous
          </button>
          
          <div className="pagination-info">
            <span>
              Page {pagination.page} of {pagination.totalPages}
            </span>
          </div>

          <button
            className="pagination-button"
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.totalPages}
            aria-label="Next page"
          >
            Next
          </button>
        </div>
      )}

      {pagination.totalPages > 1 && (
        <div className="pagination-jump">
          <label htmlFor="page-input">Go to page:</label>
          <input
            id="page-input"
            type="number"
            min="1"
            max={pagination.totalPages}
            defaultValue={pagination.page}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                const page = parseInt(e.target.value);
                if (page >= 1 && page <= pagination.totalPages) {
                  handlePageChange(page);
                }
              }
            }}
          />
        </div>
      )}
    </div>
  );
};

export default Cities;

