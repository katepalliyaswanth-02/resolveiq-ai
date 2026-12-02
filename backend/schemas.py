from typing import Literal, Optional

from pydantic import (
    BaseModel,
    Field,
    EmailStr,
    ConfigDict
)


# AI Chat Request
class ChatRequest(BaseModel):

    message: str = Field(
        min_length=1,
        max_length=4000
    )

    session_id: str = Field(
        default="demo-session",
        max_length=100
    )

    customer_id: Optional[int] = None


# AI Response
class AIResponse(BaseModel):

    reply: str
    category: str

    sentiment: Literal[
        "Positive",
        "Neutral",
        "Negative"
    ]

    priority: Literal[
        "Low",
        "Medium",
        "High"
    ]

    requires_ticket: bool
    summary: str


# Create Ticket
class TicketCreate(BaseModel):

    customer_id: Optional[int] = None

    subject: str = Field(
        min_length=1,
        max_length=200
    )

    description: str = Field(
        min_length=1,
        max_length=4000
    )

    category: str = "General"

    priority: Literal[
        "Low",
        "Medium",
        "High"
    ] = "Medium"


# Update Ticket
class TicketUpdate(BaseModel):

    status: Optional[
        Literal["Open", "Pending", "Resolved"]
    ] = None

    priority: Optional[
        Literal["Low", "Medium", "High"]
    ] = None


# Create Customer
class CustomerCreate(BaseModel):

    name: str = Field(
        min_length=1,
        max_length=100
    )

    email: str = Field(
        min_length=3,
        max_length=150
    )


# Create Knowledge Base Article
class KnowledgeCreate(BaseModel):

    title: str = Field(
        min_length=1,
        max_length=200
    )

    content: str = Field(
        min_length=1,
        max_length=5000
    )

    category: str = "General"


# User Registration
class UserCreate(BaseModel):

    name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr = Field(
        max_length=150
    )

    password: str = Field(
        min_length=12,
        max_length=128
    )


# User Login
class UserLogin(BaseModel):

    email: EmailStr = Field(
        max_length=150
    )

    password: str = Field(
        min_length=1,
        max_length=128
    )


# User Response
class UserResponse(BaseModel):

    id: int
    name: str
    email: EmailStr

    role: Literal["admin", "agent"]

    is_active: bool

    model_config = ConfigDict(
        from_attributes=True
    )


# Authentication Token
class TokenResponse(BaseModel):

    access_token: str
    token_type: str = "bearer"
    user: UserResponse