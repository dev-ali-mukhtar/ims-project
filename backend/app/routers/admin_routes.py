from math import ceil

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import String, cast, or_
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import require_admin
from ..models import AuditLog, User
from ..schemas import (
    PaginationMeta,
    RoleUpdateRequest,
    UserListResponse,
    UserOut,
    UserStatusUpdateRequest,
)

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/users", response_model=UserListResponse)
def list_users(
    admin=Depends(require_admin),
    db: Session = Depends(get_db),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    search: str | None = Query(None),
    role: str | None = Query(None),
    is_active: bool | None = Query(None),
    mfa_enabled: bool | None = Query(None),
):
    query = db.query(User)

    if search:
        pattern = f"%{search.strip()}%"
        query = query.filter(
            or_(
                User.full_name.ilike(pattern),
                User.email.ilike(pattern),
                cast(User.id, String).ilike(pattern),
            )
        )

    if role:
        query = query.filter(User.role == role)
    if is_active is not None:
        query = query.filter(User.is_active == is_active)
    if mfa_enabled is not None:
        query = query.filter(User.mfa_enabled == mfa_enabled)

    total = query.count()
    items = (
        query.order_by(User.created_at.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    return {
        "items": items,
        "meta": PaginationMeta(
            page=page,
            page_size=page_size,
            total=total,
            total_pages=max(1, ceil(total / page_size)) if total else 1,
        ),
    }


@router.patch("/users/{user_id}/role")
def update_role(
    user_id: int,
    payload: RoleUpdateRequest,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if user.id == admin.id and payload.role != "admin":
        raise HTTPException(status_code=400, detail="You cannot remove your own admin role")

    previous_role = user.role
    user.role = payload.role
    db.add(
        AuditLog(
            user_id=admin.id,
            action="ROLE_UPDATED",
            details=f"Updated {user.email} role from {previous_role} to {payload.role}",
        )
    )
    db.commit()
    return {"message": "Role updated successfully"}


@router.patch("/users/{user_id}/status")
def update_status(
    user_id: int,
    payload: UserStatusUpdateRequest,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if user.id == admin.id and not payload.is_active:
        raise HTTPException(status_code=400, detail="You cannot deactivate your own account")

    previous_status = user.is_active
    user.is_active = payload.is_active
    db.add(
        AuditLog(
            user_id=admin.id,
            action="USER_STATUS_UPDATED",
            details=(
                f"Updated {user.email} active status from "
                f"{previous_status} to {payload.is_active}"
            ),
        )
    )
    db.commit()
    return {"message": "User status updated successfully"}
