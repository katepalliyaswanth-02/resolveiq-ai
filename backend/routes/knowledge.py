from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import KnowledgeBase
from schemas import KnowledgeCreate


router = APIRouter(
    prefix="/api/knowledge",
    tags=["Knowledge Base"]
)


@router.get("")
def get_knowledge(
    db: Session = Depends(get_db)
):

    return db.query(KnowledgeBase).all()


@router.post("", status_code=201)
def create_knowledge(
    request: KnowledgeCreate,
    db: Session = Depends(get_db)
):

    item = KnowledgeBase(**request.model_dump())

    db.add(item)
    db.commit()
    db.refresh(item)

    return item


@router.put("/{item_id}")
def update_knowledge(
    item_id: int,
    request: KnowledgeCreate,
    db: Session = Depends(get_db)
):

    item = db.get(KnowledgeBase, item_id)

    if not item:
        raise HTTPException(404, "Article not found")

    for key, value in request.model_dump().items():
        setattr(item, key, value)

    db.commit()
    db.refresh(item)

    return item


@router.delete("/{item_id}")
def delete_knowledge(
    item_id: int,
    db: Session = Depends(get_db)
):

    item = db.get(KnowledgeBase, item_id)

    if not item:
        raise HTTPException(404, "Article not found")

    db.delete(item)
    db.commit()

    return {
        "message": "Article deleted successfully"
    }