import os

from contextlib import asynccontextmanager

from dotenv import load_dotenv


load_dotenv()


from fastapi import FastAPI, Depends

from fastapi.middleware.cors import CORSMiddleware

from database import (
    Base,
    engine,
    SessionLocal
)

from models import KnowledgeBase

from routes import (
    chat,
    tickets,
    customers,
    knowledge,
    analytics,
    auth
)

from security.auth import get_current_user


# Application Startup
@asynccontextmanager
async def lifespan(app: FastAPI):

    Base.metadata.create_all(
        bind=engine
    )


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


    except Exception:

        db.rollback()

        raise


    finally:

        db.close()


    yield


# FastAPI Application
app = FastAPI(

    title="ResolveIQ AI",

    description=(

        "Intelligent Customer Support "
        "and Business Automation API"
    ),

    version="1.0.0",

    lifespan=lifespan
)


# Frontend Configuration
frontend_urls = os.getenv(

    "FRONTEND_URL",

    (

        "http://localhost:5173,"
        "http://localhost:4173,"
        "http://127.0.0.1:5173,"
        "http://127.0.0.1:4173"
    )
)


allowed_origins = [

    url.strip().rstrip("/")

    for url in frontend_urls.split(",")

    if url.strip()
]


# CORS Middleware
app.add_middleware(

    CORSMiddleware,

    allow_origins=allowed_origins,

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]
)


# Authentication Routes
app.include_router(
    auth.router
)


# Protected AI Assistant Routes
app.include_router(

    chat.router,

    dependencies=[
        Depends(get_current_user)
    ]
)


# Protected Ticket Routes
app.include_router(

    tickets.router,

    dependencies=[
        Depends(get_current_user)
    ]
)


# Protected Customer Routes
app.include_router(

    customers.router,

    dependencies=[
        Depends(get_current_user)
    ]
)


# Protected Knowledge Base Routes
app.include_router(

    knowledge.router,

    dependencies=[
        Depends(get_current_user)
    ]
)


# Protected Analytics Routes
app.include_router(

    analytics.router,

    dependencies=[
        Depends(get_current_user)
    ]
)


# Root Endpoint
@app.get("/")
def root():

    return {

        "application": "ResolveIQ AI",

        "version": "1.0.0",

        "status": "running",

        "documentation": "/docs"
    }


# Public Backend Health Check
@app.get("/health")
def health():

    return {

        "status": "healthy",

        "service": "ResolveIQ AI Backend"
    }