import os
import jwt

from datetime import (
    datetime,
    timedelta,
    timezone
)

from dotenv import load_dotenv

from pwdlib import PasswordHash

from fastapi import (
    Depends,
    HTTPException,
    status
)

from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from sqlalchemy.orm import Session

from database import get_db
from models import User


load_dotenv()


# JWT Configuration
SECRET_KEY = os.getenv(
    "JWT_SECRET_KEY",
    ""
)

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv(
        "ACCESS_TOKEN_EXPIRE_MINUTES",
        "60"
    )
)


# Validate Configuration
if len(SECRET_KEY) < 32:

    raise RuntimeError(
        "Configure a secure JWT_SECRET_KEY in .env"
    )

if not 1 <= ACCESS_TOKEN_EXPIRE_MINUTES <= 1440:

    raise RuntimeError(
        "Invalid access token expiration"
    )


# Password Hashing Configuration
password_hash = PasswordHash.recommended()


DUMMY_HASH = password_hash.hash(
    "dummy-password-for-verification"
)


# Bearer Authentication
security = HTTPBearer(
    auto_error=False
)


# Hash Password
def hash_password(password: str):

    return password_hash.hash(password)


# Verify Password
def verify_password(
    plain_password: str,
    hashed_password: str
):

    return password_hash.verify(
        plain_password,
        hashed_password
    )


# Create JWT Token
def create_access_token(user_id: int):

    now = datetime.now(timezone.utc)

    expire = now + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {
        "sub": str(user_id),
        "iat": now,
        "exp": expire
    }

    token = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token


# Get Authenticated User
def get_current_user(

    credentials: HTTPAuthorizationCredentials = Depends(
        security
    ),

    db: Session = Depends(get_db)

):

    credentials_error = HTTPException(

        status_code=status.HTTP_401_UNAUTHORIZED,

        detail="Invalid or expired authentication token",

        headers={
            "WWW-Authenticate": "Bearer"
        }
    )


    if credentials is None:

        raise credentials_error


    try:

        payload = jwt.decode(

            credentials.credentials,

            SECRET_KEY,

            algorithms=[ALGORITHM],

            options={
                "require": [
                    "sub",
                    "iat",
                    "exp"
                ]
            }
        )

        user_id = int(payload["sub"])

        if user_id <= 0:

            raise credentials_error


    except (
        jwt.InvalidTokenError,
        ValueError,
        TypeError,
        KeyError
    ):

        raise credentials_error


    user = db.get(
        User,
        user_id
    )


    if user is None:

        raise credentials_error


    if not user.is_active:

        raise credentials_error


    if user.role not in ("admin", "agent"):

        raise credentials_error


    return user


# Administrator Permission
def require_admin(

    current_user: User = Depends(
        get_current_user
    )

):

    if current_user.role != "admin":

        raise HTTPException(

            status_code=403,

            detail="Administrator access required"
        )


    return current_user