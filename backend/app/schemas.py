from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str
    otp_code: Optional[str] = None


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: dict


class UserOut(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: str
    is_active: bool
    mfa_enabled: bool
    created_at: datetime

    class Config:
        from_attributes = True


class MFASetupResponse(BaseModel):
    secret: str
    provisioning_uri: str
    qr_code_data_url: str


class MFAVerifyRequest(BaseModel):
    otp_code: str


class RoleUpdateRequest(BaseModel):
    role: Literal["user", "admin"]


class UserStatusUpdateRequest(BaseModel):
    is_active: bool


class AuditOut(BaseModel):
    id: int
    user_id: Optional[int]
    user_email: Optional[EmailStr] = None
    action: str
    details: Optional[str]
    ip_address: Optional[str]
    timestamp: datetime

    class Config:
        from_attributes = True


class PaginationMeta(BaseModel):
    page: int
    page_size: int
    total: int
    total_pages: int


class UserListResponse(BaseModel):
    items: list[UserOut]
    meta: PaginationMeta


class AuditListResponse(BaseModel):
    items: list[AuditOut]
    meta: PaginationMeta
