from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Customer, Ticket
from schemas import CustomerCreate


router = APIRouter(
    prefix="/api/customers",
    tags=["Customers"]
)


@router.get("")
def get_customers(
    db: Session = Depends(get_db)
):

    return db.query(Customer).order_by(
        Customer.id.desc()
    ).all()


@router.post("", status_code=201)
def create_customer(
    request: CustomerCreate,
    db: Session = Depends(get_db)
):

    email = request.email.strip().lower()

    existing = db.query(Customer).filter(
        Customer.email == email
    ).first()

    if existing:
        raise HTTPException(
            409,
            "Customer email already exists"
        )

    customer = Customer(
        name=request.name,
        email=email
    )

    db.add(customer)
    db.commit()
    db.refresh(customer)

    return customer


@router.get("/{customer_id}")
def get_customer(
    customer_id: int,
    db: Session = Depends(get_db)
):

    customer = db.get(Customer, customer_id)

    if not customer:
        raise HTTPException(404, "Customer not found")

    tickets = db.query(Ticket).filter(
        Ticket.customer_id == customer_id
    ).all()

    return {
        "customer": customer,
        "tickets": tickets
    }