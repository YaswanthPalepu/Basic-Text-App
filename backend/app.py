from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Set specific origin in production
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {"status": "OK"}

@app.get("/healthz")
def liveness():
    return {"status": "alive"}

@app.post("/process")
async def process(user_input: str = Form(...)):
    return {"response": f"You said: {user_input}. This is appended by backend."}