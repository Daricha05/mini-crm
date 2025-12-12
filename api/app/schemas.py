from pydantic import BaseModel, EmailStr
from typing import Literal

class ClientBase(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    status: Literal["prospect", "actif"] = "prospect"

class ClientCreate(ClientBase):
    pass

class Client(ClientBase):
    id: int
    class Config:
        from_attributes = True