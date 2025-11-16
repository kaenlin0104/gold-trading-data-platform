from sqlalchemy import Column, Integer, Float, String, ForeignKey, DateTime
from sqlalchemy.sql import func
from .db import Base

class Trade(Base):
    __tablename__ = "trades"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    side = Column(String(10))  # buy / sell
    qty = Column(Float)
    price = Column(Float)
    timestamp = Column(DateTime, server_default=func.now())
