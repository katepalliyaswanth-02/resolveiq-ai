from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    Float,
    ForeignKey,
    Boolean
)

from database import Base


def utc_now():
    return datetime.now(timezone.utc)


# Customer Model
class Customer(Base):

    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False)
    created_at = Column(DateTime, default=utc_now)


# Ticket Model
class Ticket(Base):

    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(
        Integer,
        ForeignKey("customers.id"),
        nullable=True
    )

    subject = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)

    category = Column(String(50), default="General")
    priority = Column(String(20), default="Medium")
    sentiment = Column(String(20), default="Neutral")
    status = Column(String(20), default="Open")
    source = Column(String(20), default="Manual")

    created_at = Column(DateTime, default=utc_now)


# Conversation Model
class Conversation(Base):

    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String(100), index=True)

    message = Column(Text, nullable=False)
    reply = Column(Text, nullable=False)

    category = Column(String(50), default="General")
    sentiment = Column(String(20), default="Neutral")
    priority = Column(String(20), default="Medium")

    response_time = Column(Float, default=0)

    created_at = Column(DateTime, default=utc_now)


# Knowledge Base Model
class KnowledgeBase(Base):

    __tablename__ = "knowledge_base"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(200), nullable=False)
    content = Column(Text, nullable=False)
    category = Column(String(100), default="General")

    created_at = Column(DateTime, default=utc_now)


# User Authentication Model
class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(150),
        unique=True,
        index=True,
        nullable=False
    )

    hashed_password = Column(
        String(255),
        nullable=False
    )

    role = Column(
        String(20),
        default="agent",
        nullable=False
    )

    is_active = Column(
        Boolean,
        default=True,
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=utc_now
    )