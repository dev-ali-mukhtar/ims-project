from math import ceil

from fastapi import APIRouter, Depends, Query
from sqlalchemy import or_
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import require_admin
from ..models import AuditLog, User
from ..schemas import AuditListResponse, AuditOut, PaginationMeta

router = APIRouter(prefix="/audit", tags=["Audit"])


@router.get("/logs", response_model=AuditListResponse)
def get_audit_logs(
    admin=Depends(require_admin),
    db: Session = Depends(get_db),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    search: str | None = Query(None),
    action: str | None = Query(None),
):
    query = db.query(AuditLog, User.email.label("user_email")).outerjoin(
        User, AuditLog.user_id == User.id
    )

    if search:
        pattern = f"%{search.strip()}%"
        query = query.filter(
            or_(
                AuditLog.action.ilike(pattern),
                AuditLog.details.ilike(pattern),
                AuditLog.ip_address.ilike(pattern),
                User.email.ilike(pattern),
            )
        )

    if action:
        query = query.filter(AuditLog.action == action)

    total = query.count()
    rows = (
        query.order_by(AuditLog.timestamp.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )
    items = [
        AuditOut(
            id=audit.id,
            user_id=audit.user_id,
            user_email=user_email,
            action=audit.action,
            details=audit.details,
            ip_address=audit.ip_address,
            timestamp=audit.timestamp,
        )
        for audit, user_email in rows
    ]

    return {
        "items": items,
        "meta": PaginationMeta(
            page=page,
            page_size=page_size,
            total=total,
            total_pages=max(1, ceil(total / page_size)) if total else 1,
        ),
    }
