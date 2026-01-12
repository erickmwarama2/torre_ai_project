from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, APIRouter
from typing import Any, Dict
import httpx
import os
from google import genai
import json

load_dotenv()

advice_router = APIRouter()


@advice_router.post("/advice")
async def get_advice(payload: Dict[str, Any]):
    
    client = genai.Client()
    prompt = f"""
    You are a helpful travel assistant.
    You are provided with a payload of weather information in a given city.
    Could you provide an itinerary for the day based on the weather information.

    Here is the payload: {payload}.

    Return the itinerary in a simple text format.
    """

    response = client.models.generate_content(
        model="gemini-3-flash-preview",
        contents=prompt,
    )
    response_data = response.text
    return {"advice": response_data}