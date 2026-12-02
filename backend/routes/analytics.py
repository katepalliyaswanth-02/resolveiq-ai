from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from database import get_db
from models import Ticket, Customer, Conversation


router = APIRouter(
    prefix="/api/analytics",
    tags=["Analytics"]
)


@router.get("")
def get_analytics(
    db: Session = Depends(get_db)
):

    total = db.query(Ticket).count()

    resolved = db.query(Ticket).filter(
        Ticket.status == "Resolved"
    ).count()

    open_tickets = db.query(Ticket).filter(
        Ticket.status == "Open"
    ).count()

    pending = db.query(Ticket).filter(
        Ticket.status == "Pending"
    ).count()

    ai_tickets = db.query(Ticket).filter(
        Ticket.source == "AI"
    ).count()

    customers = db.query(Customer).count()

    conversations = db.query(Conversation).count()

    average_time = db.query(
        func.avg(Conversation.response_time)
    ).scalar() or 0

    categories = (
        db.query(
            Ticket.category,
            func.count(Ticket.id)
        )
        .group_by(Ticket.category)
        .all()
    )

    sentiments = (
        db.query(
            Conversation.sentiment,
            func.count(Conversation.id)
        )
        .group_by(Conversation.sentiment)
        .all()
    )

    daily_activity = (
        db.query(
            func.date(Ticket.created_at),
            func.count(Ticket.id)
        )
        .group_by(func.date(Ticket.created_at))
        .order_by(func.date(Ticket.created_at))
        .all()
    )

    return {
        "total_tickets": total,
        "resolved_tickets": resolved,
        "open_tickets": open_tickets,
        "pending_tickets": pending,
        "ai_generated_tickets": ai_tickets,
        "total_customers": customers,
        "total_conversations": conversations,

        "resolution_rate": round(
            resolved / total * 100, 2
        ) if total else 0,

        "average_response_time": round(
            average_time, 2
        ),

        "categories": [
            {"name": name, "value": count}
            for name, count in categories
        ],

        "sentiments": [
            {"name": name, "value": count}
            for name, count in sentiments
        ],

        "daily_activity": [
            {"date": date, "tickets": count}
            for date, count in daily_activity
        ]
    }