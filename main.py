from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os
from rag_service import generate_response

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    userPrompt: str
    currentState: dict
    isTurnUpdate: bool

@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    response_text = await generate_response(
        request.userPrompt, 
        request.currentState, 
        request.isTurnUpdate
    )
    return {"reply": response_text}

# Mount React static files
app.mount("/assets", StaticFiles(directory="dist/assets"), name="assets")

@app.get("/{full_path:path}")
async def catch_all(full_path: str):
    return FileResponse("dist/index.html")
