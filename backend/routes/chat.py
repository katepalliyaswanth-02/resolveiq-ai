import time
import httpx

from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from pydantic import ValidationError

from database import get_db

from models import (
    Conversation,
    KnowledgeBase,
    Ticket,
    Customer
)

from schemas import ChatRequest

from services.ollama_service import (
    generate_ai_response,
    check_ollama
)


router = APIRouter(

    prefix="/api",

    tags=["AI Assistant"]
)


# AI Health Check
@router.get("/health")
async def health():

    return await check_ollama()


# AI Chat Endpoint
@router.post("/chat")
async def chat(

    request: ChatRequest,

    db: Session = Depends(get_db)

):

    if request.customer_id is not None:

        if not db.get(
            Customer,
            request.customer_id
        ):

            raise HTTPException(

                status_code=404,

                detail="Customer not found"
            )


    start_time = time.perf_counter()


    # Retrieve Business Knowledge
    knowledge_items = (
        db.query(KnowledgeBase).all()
    )


    knowledge = "\n\n".join(

        f"{item.title}: {item.content}"

        for item in knowledge_items

    )[:12000]


    if not knowledge:

        knowledge = (
            "No business policies are configured."
        )


    # Retrieve Previous Conversations
    previous_chats = (

        db.query(Conversation)

        .filter(
            Conversation.session_id
            == request.session_id
        )

        .order_by(
            Conversation.id.desc()
        )

        .limit(5)

        .all()
    )


    history = []


    for item in reversed(previous_chats):

        history.append({

            "role": "user",

            "content": item.message
        })


        history.append({

            "role": "assistant",

            "content": item.reply
        })


    # Generate AI Response
    try:

        result = await generate_ai_response(

            request.message,

            knowledge,

            history
        )


    except httpx.HTTPError:

        raise HTTPException(

            status_code=503,

            detail=(
                "AI provider is unavailable "
                "or the model failed."
            )
        )


    except (

        ValidationError,

        ValueError,

        KeyError,

        IndexError,

        TypeError

    ):

        raise HTTPException(

            status_code=502,

            detail=(
                "AI returned an invalid response. "
                "Try again."
            )
        )


    response_time = round(

        time.perf_counter() - start_time,

        2
    )


    # Save Conversation
    conversation = Conversation(

        session_id=request.session_id,

        message=request.message,

        reply=result.reply,

        category=result.category,

        sentiment=result.sentiment,

        priority=result.priority,

        response_time=response_time
    )


    db.add(conversation)


    ticket_id = None


    # Automatic Ticket Creation
    if result.requires_ticket:

        ticket = Ticket(

            customer_id=request.customer_id,

            subject=result.summary[:200],

            description=request.message,

            category=result.category[:50],

            priority=result.priority,

            sentiment=result.sentiment,

            status="Open",

            source="AI"
        )


        db.add(ticket)


        db.flush()


        ticket_id = ticket.id


    db.commit()


    return {

        **result.model_dump(),

        "ticket_id": ticket_id,

        "response_time": response_time
    }


# Conversation History
@router.get("/conversations/{session_id}")
def get_conversations(

    session_id: str,

    db: Session = Depends(get_db)

):

    return (

        db.query(Conversation)

        .filter(

            Conversation.session_id == session_id
        )

        .order_by(
            Conversation.id.asc()
        )

        .all()
    )