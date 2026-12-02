import os

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from database import Base, engine, SessionLocal
from models import KnowledgeBase

from routes import (
    chat,
    tickets,
    customers,
    knowledge,
    analytics
)


load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):

    Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    try:
        if db.query(KnowledgeBase).count() == 0:

            articles = [
                KnowledgeBase(
                    title="Refund Policy",
                    category="Refund",
                    content=(
                        "Customers may request refunds "
                        "within 7 days of delivery. "
                        "Refund requests require review."
                    )
                ),

                KnowledgeBase(
                    title="Shipping Policy",
                    category="Delivery",
                    content=(
                        "Standard delivery takes "
                        "3 to 5 business days."
                    )
                ),

                KnowledgeBase(
                    title="Customer Support Hours",
                    category="Support",
                    content=(
                        "Human support is available "
                        "Monday to Saturday, "
                        "9 AM to 6 PM IST."
                    )
                ),

                KnowledgeBase(
                    title="Payment Issues",
                    category="Payment",
                    content=(
                        "Failed payments and duplicate "
                        "charges require human review. "
                        "Never request full card details."
                    )
                )
            ]

            db.add_all(articles)
            db.commit()

    finally:
        db.close()

    yield


app = FastAPI(
    title="ResolveIQ AI",
    description=(
        "Intelligent Customer Support "
        "and Business Automation API"
    ),
    version="1.0.0",
    lifespan=lifespan
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        os.getenv(
            "FRONTEND_URL",
            "http://localhost:5173"
        )
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(chat.router)
app.include_router(tickets.router)
app.include_router(customers.router)
app.include_router(knowledge.router)
app.include_router(analytics.router)


@app.get("/")
def root():

    return {
        "application": "ResolveIQ AI",
        "version": "1.0.0",
        "status": "running",
        "documentation": "/docs"
    }