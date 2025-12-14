from sqlalchemy import Column, Integer, String, Enum as SQLEnum
from .database import Base
from pydantic import BaseModel

class Client(Base):
    __tablename__ = "clients"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String)
    status = Column(SQLEnum("prospect", "actif", name="status_enum"), default="prospect")
    
class LoginPayload(BaseModel):
    username: str
    password: str