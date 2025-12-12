from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import SessionLocal, engine
from ..models import Client as ClientModel
from ..schemas import ClientCreate, Client
from typing import List

router = APIRouter(prefix="/clients", tags=["clients"])

def get_db():
    db = SessionLocal()
    try: yield db
    finally: db.close()

@router.post("/", response_model=Client)
def create_client(client: ClientCreate, db: Session = Depends(get_db)):
    # Vérifier email unique
    db_client = db.query(ClientModel).filter(ClientModel.email == client.email).first()
    if db_client: raise HTTPException(status_code=400, detail="Email déjà utilisé")
    new_client = ClientModel(**client.dict())
    db.add(new_client); db.commit(); db.refresh(new_client)
    return new_client

@router.get("/", response_model=List[Client])
def get_clients(status: str = None, db: Session = Depends(get_db)):
    query = db.query(ClientModel)
    if status: query = query.filter(ClientModel.status == status)
    return query.all()

@router.put("/{client_id}", response_model=Client)
def update_client(client_id: int, client: ClientCreate, db: Session = Depends(get_db)):
    db_client = db.query(ClientModel).filter(ClientModel.id == client_id).first()
    if not db_client: raise HTTPException(status_code=404, detail="Client non trouvé")
    for key, value in client.dict().items(): setattr(db_client, key, value)
    db.commit(); db.refresh(db_client)
    return db_client

@router.delete("/{client_id}")
def delete_client(client_id: int, db: Session = Depends(get_db)):
    db_client = db.query(ClientModel).filter(ClientModel.id == client_id).first()
    if not db_client: raise HTTPException(status_code=404, detail="Client non trouvé")
    db.delete(db_client); db.commit()
    return {"message": "Client supprimé"}