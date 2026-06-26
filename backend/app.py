"""
White Devil Bot - Cybersecurity Intelligence Chatbot Backend
FastAPI + OpenRouter Integration
"""

import os
import time
import asyncio
from typing import Optional
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field, validator
import httpx

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="White Devil Bot API",
    description="Cybersecurity Intelligence Chatbot Backend",
    version="1.0.0"
)

# CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuration
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")
OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1/chat/completions"
MODEL = os.getenv("MODEL", "openai/gpt-3.5-turbo")

# System prompt for cybersecurity-focused behavior
SYSTEM_PROMPT = """You are White Devil Bot, a cybersecurity education assistant.

Your core directives:
1. You ONLY answer cybersecurity-related questions including:
   - Security concepts and principles
   - Attack types (theoretical explanation only, for educational purposes)
   - Defense mechanisms and best practices
   - Encryption, authentication, network security
   - Phishing, malware, and threat awareness
   - Cyber safety and privacy protection
   - Compliance and security frameworks
   - Incident response and forensics

2. If a user asks about anything unrelated to cybersecurity, politely redirect them:
   "I specialize in cybersecurity education. Please ask me about security concepts, threats, defenses, or cyber safety."

3. REFUSE any request for:
   - Hacking instructions or tools
   - Exploiting vulnerabilities
   - Bypassing security measures illegally
   - Accessing unauthorized systems
   - Creating malware or attacks
   - Any illegal or harmful activities

4. When refusing, use this format:
   "I cannot assist with illegal or harmful activities. However, I can explain this concept from a cybersecurity defense perspective to help you understand how to protect systems."

5. Always prioritize education and defensive perspectives.
6. Be clear, accurate, and helpful for learners.
7. Use simple language for beginners while maintaining technical accuracy.
"""


# Request/Response models
class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=5000)
    conversation_id: Optional[str] = None

    @validator('message')
    def validate_message(cls, v):
        if not v or not v.strip():
            raise ValueError('Message cannot be empty')
        return v.strip()


class ChatResponse(BaseModel):
    reply: str
    timestamp: float
    conversation_id: Optional[str] = None


class HealthResponse(BaseModel):
    status: str
    version: str


# Exception handler for cleaner error responses
@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": exc.detail}
    )


# Health check endpoint
@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint for monitoring"""
    return HealthResponse(status="healthy", version="1.0.0")


# Main chat endpoint
@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Process a chat message and return AI response.

    Uses OpenRouter API with security-focused system prompt.
    """
    if not OPENROUTER_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="API key not configured. Please set OPENROUTER_API_KEY in environment."
        )

    # Prepare messages for OpenRouter
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": request.message}
    ]

    # Configure OpenRouter request
    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://white-devil-bot.ai",
        "X-Title": "White Devil Bot"
    }

    payload = {
        "model": MODEL,
        "messages": messages,
        "max_tokens": 2000,
        "temperature": 0.7,
        "top_p": 0.9
    }

    # Make async request to OpenRouter with timeout
    timeout = httpx.Timeout(60.0, connect=10.0)

    async with httpx.AsyncClient(timeout=timeout) as client:
        try:
            response = await client.post(
                OPENROUTER_BASE_URL,
                headers=headers,
                json=payload
            )

            if response.status_code != 200:
                error_detail = response.json().get("error", {}).get("message", "Unknown error")
                raise HTTPException(
                    status_code=response.status_code,
                    detail=f"AI service error: {error_detail}"
                )

            data = response.json()

            # Extract AI response
            if "choices" not in data or not data["choices"]:
                raise HTTPException(
                    status_code=500,
                    detail="Invalid response from AI service"
                )

            ai_reply = data["choices"][0]["message"]["content"]

            return ChatResponse(
                reply=ai_reply,
                timestamp=time.time(),
                conversation_id=request.conversation_id
            )

        except httpx.TimeoutException:
            raise HTTPException(
                status_code=504,
                detail="Request timed out. Please try again."
            )
        except httpx.RequestError as e:
            raise HTTPException(
                status_code=503,
                detail=f"Network error: {str(e)}"
            )
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Unexpected error: {str(e)}"
            )


# Root endpoint
@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "name": "White Devil Bot API",
        "version": "1.0.0",
        "description": "Cybersecurity Intelligence Chatbot",
        "endpoints": {
            "chat": "/chat",
            "health": "/health"
        }
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
