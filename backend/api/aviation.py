from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, APIRouter
import httpx
import os

load_dotenv()

aviation_router = APIRouter()

@aviation_router.get("/cities")
async def get_cities():
    aviation_stack_url = os.getenv("AVIATION_STACK_URL")
    aviation_stack_api_key = os.getenv("AVIATION_STACK_API_KEY")
    
    if not aviation_stack_url:
        raise HTTPException(
            status_code=500,
            detail="AVIATION_STACK_URL environment variable is not set"
        )
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{aviation_stack_url}/cities?access_key={aviation_stack_api_key}")
            response.raise_for_status()
            response_data = response.json()
            return response_data["data"]
    except httpx.HTTPError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Error fetching data from Aviation Stack API: {str(e)}"
        )