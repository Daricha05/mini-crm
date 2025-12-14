from app.models import LoginPayload
from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routes import clients
import jwt

app = FastAPI(title="Mini-CRM API", version="1.0.0")
Base.metadata.create_all(bind=engine)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# JWT simple (clé secrète statique)
SECRET_KEY = "your-secret-key"
security = HTTPBearer()

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try: jwt.decode(credentials.credentials, SECRET_KEY, algorithms=["HS256"])
    except: raise HTTPException(status_code=401, detail="Token invalide")

app.include_router(clients.router, dependencies=[Depends(verify_token)])

@app.post("/login")
def login(payload: LoginPayload):
    if payload.username == "admin" and payload.password == "admin":
        token = jwt.encode({"sub": payload.username}, SECRET_KEY, algorithm="HS256")
        return {"access_token": token}
    raise HTTPException(status_code=401, detail="Identifiants invalides")