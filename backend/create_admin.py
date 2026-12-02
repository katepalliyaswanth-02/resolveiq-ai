from getpass import getpass

from pydantic import ValidationError

from database import (
    Base,
    engine,
    SessionLocal
)

from models import User

from schemas import UserCreate

from security.auth import hash_password


def create_admin():

    Base.metadata.create_all(
        bind=engine
    )


    print("\n================================")

    print(" ResolveIQ AI - Admin Setup")

    print("================================\n")


    name = input(
        "Enter admin name: "
    ).strip()


    email = input(
        "Enter admin email: "
    ).strip().lower()


    password = getpass(
        "Enter admin password: "
    )


    confirm_password = getpass(
        "Confirm password: "
    )


    if password != confirm_password:

        print(
            "\nPasswords do not match."
        )

        return


    try:

        data = UserCreate(

            name=name,

            email=email,

            password=password
        )


    except ValidationError:

        print(
            "\nInvalid name, email or password."
        )

        print(
            "Password must contain at least 12 characters."
        )

        return


    email = data.email.lower().strip()


    db = SessionLocal()


    try:

        existing_user = (

            db.query(User)

            .filter(
                User.email == email
            )

            .first()
        )


        if existing_user:

            print(
                "\nUser already exists."
            )

            return


        admin = User(

            name=data.name,

            email=email,

            hashed_password=hash_password(
                data.password
            ),

            role="admin",

            is_active=True
        )


        db.add(admin)


        db.commit()


        print("\n================================")

        print(" Administrator created successfully!")

        print("================================")

        print(f"Email: {email}")

        print("Role: admin")


    except Exception:

        db.rollback()

        print(
            "\nAdministrator creation failed."
        )

        raise


    finally:

        db.close()


if __name__ == "__main__":

    create_admin()