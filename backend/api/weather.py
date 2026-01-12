from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, APIRouter, Query
import httpx
import os

load_dotenv()

weather_router = APIRouter()


@weather_router.get("/weather")
async def get_current_weather(city: str = Query(..., description="City name to get weather for")):
    weather_api_url = os.getenv("WEATHER_STACK_URL")
    weather_api_key = os.getenv("WEATHER_STACK_API_KEY")
    
    if not weather_api_url:
        raise HTTPException(
            status_code=500,
            detail="WEATHER_API_URL environment variable is not set"
        )
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{weather_api_url}/current?access_key={weather_api_key}&query={city}")
            response.raise_for_status()
            weather_response = response.json()
            return weather_response["current"]
    except httpx.HTTPError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Error fetching data from Weather API: {str(e)}"
        )

