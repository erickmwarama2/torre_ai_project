# Travel Advisory App

A travel advisory application that provides personalized travel itinerary suggestions based on expected weather conditions in destination cities. The app helps travelers plan their trips by analyzing weather data and generating AI-powered recommendations for daily activities and sightseeing.

## Features

- **City Selection**: Browse and select from a comprehensive list of cities worldwide
- **Weather Information**: Get real-time weather data for any destination city
- **AI-Powered Itinerary Suggestions**: Receive personalized travel itinerary recommendations based on current weather conditions
- **Responsive Design**: Modern, user-friendly interface built with React

## Tech Stack

### Backend
- **FastAPI**: Modern Python web framework for building APIs
- **WeatherStack API**: Real-time weather data integration
- **Google Gemini AI**: AI-powered itinerary generation
- **Uvicorn**: ASGI server for running the FastAPI application

### Frontend
- **React**: JavaScript library for building user interfaces
- **React Router**: Client-side routing
- **CSS**: Styling and responsive design

## Project Structure

```
renan/
├── backend/
│   ├── api/
│   │   ├── advice.py      # AI itinerary generation endpoint
│   │   ├── aviation.py    # Aviation-related endpoints
│   │   └── weather.py     # Weather data endpoints
│   ├── main.py            # FastAPI application entry point
│   └── requirements.txt   # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Cities.js  # City selection page
│   │   │   └── Weather.js # Weather and itinerary display page
│   │   └── services/      # API service modules
│   └── package.json       # Node.js dependencies
└── README.md
```

## Prerequisites

- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn
- WeatherStack API key
- Google Gemini API credentials

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file in the `backend` directory with the following variables:
   ```env
   WEATHER_STACK_URL=https://api.weatherstack.com
   WEATHER_STACK_API_KEY=your_weatherstack_api_key
   # Add Google Gemini API credentials as needed
   ```

5. Run the backend server:
   ```bash
   python main.py
   ```
   
   The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   
   The frontend will be available at `http://localhost:3000`

## Usage

1. **Browse Cities**: Start by visiting the Cities page to see a list of available destinations
2. **Select a City**: Click on any city to view its weather information
3. **View Weather**: See current weather conditions including temperature, humidity, and other relevant metrics
4. **Get Itinerary Suggestions**: The app automatically generates personalized travel itinerary recommendations based on the weather conditions

## API Endpoints

- `GET /weather?city={city_name}`: Get current weather data for a specific city
- `POST /advice`: Generate travel itinerary suggestions based on weather data
- Additional endpoints available through the aviation router

## Development

The backend uses FastAPI with CORS middleware configured to allow requests from the React frontend running on `http://localhost:3000`. The frontend uses React Router for navigation between the Cities and Weather pages.

## License

This project is open source and available for personal and commercial use.

