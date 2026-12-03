
from getpass import getpass

from database import SessionLocal
from models import User
from security.auth import hash_password


def reset_password():
    db = SessionLocal()

    try:
        email = input("Enter admin email: ").strip().lower()

        user = db.query(User).filter(
            User.email == email,
            User.role == "admin"
        ).first()

        if not user:
            print("Admin account not found!")
            return

        password = getpass("Enter new password: ")
        confirm = getpass("Confirm new password: ")

        if len(password) < 12 or len(password) > 128:
            print("Password must contain 12-128 characters.")
            return

        if password != confirm:
            print("Passwords do not match!")
            return

        user.hashed_password = hash_password(password)

        db.commit()

        print("\nPassword reset successfully!")
        print("Admin email:", user.email)

    except Exception as error:
        db.rollback()
        print("Password reset failed:", type(error).__name__)

    finally:
        db.close()


if __name__ == "__main__":
    reset_password()
