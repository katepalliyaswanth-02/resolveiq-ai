from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Ticket, Customer
from schemas import TicketCreate, TicketUpdate


router = APIRouter(
    prefix="/api/tickets",
    tags=["Tickets"]
)


@router.get("")
def get_tickets(
    status: str = None,
    priority: str = None,
    db: Session = Depends(get_db)
):

    query = db.query(Ticket)

    if status:
        query = query.filter(Ticket.status == status)

    if priority:
        query = query.filter(Ticket.priority == priority)

    return query.order_by(Ticket.id.desc()).all()


@router.post("", status_code=201)
def create_ticket(
    request: TicketCreate,
    db: Session = Depends(get_db)
):

    if request.customer_id is not None:
        if not db.get(Customer, request.customer_id):
            raise HTTPException(404, "Customer not found")

    ticket = Ticket(**request.model_dump())

    db.add(ticket)
    db.commit()
    db.refresh(ticket)

    return ticket


@router.get("/{ticket_id}")
def get_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):

    ticket = db.get(Ticket, ticket_id)

    if not ticket:
        raise HTTPException(404, "Ticket not found")

    return ticket


@router.patch("/{ticket_id}")
def update_ticket(
    ticket_id: int,
    request: TicketUpdate,
    db: Session = Depends(get_db)
):

    ticket = db.get(Ticket, ticket_id)

    if not ticket:
        raise HTTPException(404, "Ticket not found")

    for key, value in request.model_dump(
        exclude_none=True
    ).items():

        setattr(ticket, key, value)

    db.commit()
    db.refresh(ticket)

    return ticket


@router.delete("/{ticket_id}")
def delete_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):

    ticket = db.get(Ticket, ticket_id)

    if not ticket:
        raise HTTPException(404, "Ticket not found")

    db.delete(ticket)
    db.commit()

    return {
        "message": "Ticket deleted successfully"
    }