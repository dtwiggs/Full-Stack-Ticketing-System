from pydantic import BaseModel, Field
from typing import Literal


# ==========================================
# Create User Request
# ==========================================

class UserCreate(BaseModel):
    first_name: str = Field(min_length=1, max_length=50)
    last_name: str = Field(min_length=1, max_length=50)
    email: str = Field(min_length=3, max_length=255)
    phone: str | None = Field(default=None, max_length=20)


# ==========================================
# Purchase Tickets Request
# ==========================================

class OrderCreate(BaseModel):
    user_id: int = Field(gt=0)
    ticket_type_id: int = Field(gt=0)
    quantity: int = Field(gt=0)

    payment_method: Literal[
        "credit_card",
        "debit_card",
        "paypal"
    ] = "credit_card"


# ==========================================
# Create Review Request
# ==========================================

class ReviewCreate(BaseModel):
    user_id: int = Field(gt=0)
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=1, max_length=1000)