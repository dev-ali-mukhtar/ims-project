from fastapi import APIRouter, Depends

from ..deps import get_current_user
from ..models import User

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/dashboard")
def user_dashboard(current_user: User = Depends(get_current_user)):
    return {
        "message": f"Welcome {current_user.full_name}",
        "role": current_user.role,
        "mfa_enabled": current_user.mfa_enabled,
    }
