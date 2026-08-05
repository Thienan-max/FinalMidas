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

# Mount static files safely
if os.path.exists("frontend") and os.path.isdir("frontend"):
    app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")
else:
    @app.get("/")
    def root():
        return {"message": "Frontend not built yet. Run 'npm run build' and move dist to frontend."}
