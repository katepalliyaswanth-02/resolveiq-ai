from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from sqlalchemy.exc import IntegrityError

from database import get_db

from models import User

from schemas import (
    UserCreate,
    UserLogin,
    UserResponse,
    TokenResponse
)

from security.auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    require_admin,
    DUMMY_HASH
)


router = APIRouter(

    prefix="/api/auth",

    tags=["Authentication"]
)


# Register Support Agent
@router.post(

    "/register",

    response_model=UserResponse,

    status_code=201
)
def register(

    request: UserCreate,

    db: Session = Depends(get_db),

    admin: User = Depends(require_admin)

):

    email = request.email.lower().strip()

    name = request.name.strip()


    if len(name) < 2:

        raise HTTPException(
            status_code=422,
            detail="Enter a valid name"
        )


    existing_user = (

        db.query(User)

        .filter(User.email == email)

        .first()
    )


    if existing_user:

        raise HTTPException(

            status_code=409,

            detail="Email already registered"
        )


    user = User(

        name=name,

        email=email,

        hashed_password=hash_password(
            request.password
        ),

        role="agent",

        is_active=True
    )


    db.add(user)


    try:

        db.commit()


    except IntegrityError:

        db.rollback()

        raise HTTPException(

            status_code=409,

            detail="Email already registered"
        )


    db.refresh(user)


    return user


# Login User
@router.post(

    "/login",

    response_model=TokenResponse
)
def login(

    request: UserLogin,

    db: Session = Depends(get_db)

):

    email = request.email.lower().strip()


    user = (

        db.query(User)

        .filter(User.email == email)

        .first()
    )


    stored_hash = (

        user.hashed_password

        if user

        else DUMMY_HASH
    )


    valid_password = verify_password(

        request.password,

        stored_hash
    )


    if (

        not user

        or not valid_password

        or not user.is_active

        or user.role not in ("admin", "agent")

    ):

        raise HTTPException(

            status_code=401,

            detail="Invalid email or password"
        )


    access_token = create_access_token(
        user.id
    )


    return {

        "access_token": access_token,

        "token_type": "bearer",

        "user": user
    }


# Get Current User
@router.get(

    "/me",

    response_model=UserResponse
)
def get_me(

    current_user: User = Depends(
        get_current_user
    )

):

    return current_user