from typing import Literal, Optional

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    session_id: str = Field(default="demo-session", max_length=100)
    customer_id: Optional[int] = None


class AIResponse(BaseModel):
    reply: str
    category: str
    sentiment: Literal["Positive", "Neutral", "Negative"]
    priority: Literal["Low", "Medium", "High"]
    requires_ticket: bool
    summary: str


class TicketCreate(BaseModel):
    customer_id: Optional[int] = None
    subject: str = Field(min_length=1, max_length=200)
    description: str = Field(min_length=1, max_length=4000)
    category: str = "General"
    priority: Literal["Low", "Medium", "High"] = "Medium"


class TicketUpdate(BaseModel):
    status: Optional[
        Literal["Open", "Pending", "Resolved"]
    ] = None

    priority: Optional[
        Literal["Low", "Medium", "High"]
    ] = None


class CustomerCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: str = Field(min_length=3, max_length=150)


class KnowledgeCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    content: str = Field(min_length=1, max_length=5000)
    category: str = "General"