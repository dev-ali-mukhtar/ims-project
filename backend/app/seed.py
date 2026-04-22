from .auth import hash_password
from .database import Base, SessionLocal, engine
from .models import User


def seed_admin():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    existing = db.query(User).filter(User.email == "admin@example.com").first()

    if not existing:
        admin = User(
            full_name="System Admin",
            email="admin@example.com",
            password_hash=hash_password("Admin@123"),
            role="admin",
            is_active=True,
        )
        db.add(admin)
        db.commit()
        print("Admin created: admin@example.com / Admin@123")
    else:
        print("Admin already exists")

    db.close()


if __name__ == "__main__":
    seed_admin()
