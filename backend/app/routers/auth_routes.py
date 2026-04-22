from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from ..auth import (
    create_access_token,
    generate_mfa_secret,
    generate_qr_code_data_url,
    get_totp,
    hash_password,
    verify_password,
)
from ..database import get_db
from ..deps import get_current_user
from ..models import AuditLog, User
from ..schemas import (
    MFASetupResponse,
    MFAVerifyRequest,
    TokenResponse,
    UserCreate,
    UserLogin,
    UserOut,
)

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=UserOut)
def register(user_data: UserCreate, request: Request, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user_data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        full_name=user_data.full_name,
        email=user_data.email,
        password_hash=hash_password(user_data.password),
        role="user",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    db.add(
        AuditLog(
            user_id=user.id,
            action="REGISTER",
            details="New user registered",
            ip_address=request.client.host if request.client else None,
        )
    )
    db.commit()
    return user


@router.post("/login", response_model=TokenResponse)
def login(login_data: UserLogin, request: Request, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == login_data.email).first()
    if not user or not verify_password(login_data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    if not user.is_active:
        raise HTTPException(
            status_code=403, detail="Account is inactive. Contact an administrator."
        )

    if user.mfa_enabled:
        if not login_data.otp_code:
            raise HTTPException(status_code=401, detail="OTP code required")

        totp = get_totp(user.mfa_secret)
        if not totp.verify(login_data.otp_code):
            raise HTTPException(status_code=401, detail="Invalid OTP code")

    token = create_access_token({"user_id": user.id, "role": user.role})

    db.add(
        AuditLog(
            user_id=user.id,
            action="LOGIN",
            details="User logged in",
            ip_address=request.client.host if request.client else None,
        )
    )
    db.commit()

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
            "role": user.role,
            "mfa_enabled": user.mfa_enabled,
        },
    }


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)):
    return current_user


@router.post("/mfa/setup", response_model=MFASetupResponse)
def mfa_setup(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    secret = generate_mfa_secret()
    current_user.mfa_secret = secret
    db.commit()

    uri = get_totp(secret).provisioning_uri(
        name=current_user.email, issuer_name="IAM Dissertation App"
    )
    db.add(
        AuditLog(
            user_id=current_user.id,
            action="MFA_SETUP_INITIATED",
            details="User generated a new MFA secret",
        )
    )
    db.commit()
    return {
        "secret": secret,
        "provisioning_uri": uri,
        "qr_code_data_url": generate_qr_code_data_url(uri),
    }


@router.post("/mfa/verify")
def mfa_verify(
    payload: MFAVerifyRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not current_user.mfa_secret:
        raise HTTPException(status_code=400, detail="MFA not initialized")

    totp = get_totp(current_user.mfa_secret)
    if not totp.verify(payload.otp_code):
        raise HTTPException(status_code=400, detail="Invalid OTP code")

    current_user.mfa_enabled = True
    db.add(
        AuditLog(
            user_id=current_user.id,
            action="MFA_ENABLED",
            details="User enabled MFA successfully",
        )
    )
    db.commit()
    return {"message": "MFA enabled successfully"}
