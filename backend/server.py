from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, UploadFile, File
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
from enum import Enum
import uuid
from datetime import datetime, timezone, timedelta
from bson import ObjectId
from bson.errors import InvalidId
import bcrypt
import jwt
from twilio.rest import Client
import secrets
import shutil

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

JWT_ALGORITHM = "HS256"
UPLOAD_DIR = Path("/app/uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

# Twilio client
twilio_client = None
try:
    account_sid = os.environ.get('TWILIO_ACCOUNT_SID')
    auth_token = os.environ.get('TWILIO_AUTH_TOKEN')
    if account_sid and auth_token and not account_sid.startswith('your_'):
        twilio_client = Client(account_sid, auth_token)
except Exception as e:
    logging.warning(f"Twilio client not initialized: {e}")

def get_jwt_secret() -> str:
    return os.environ["JWT_SECRET"]

def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode("utf-8"), salt)
    return hashed.decode("utf-8")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))

def create_access_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email, "exp": datetime.now(timezone.utc) + timedelta(minutes=15), "type": "access"}
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)

def create_refresh_token(user_id: str) -> str:
    payload = {"sub": user_id, "exp": datetime.now(timezone.utc) + timedelta(days=7), "type": "refresh"}
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)

async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

class PlacementType(str, Enum):
    ARM = "arm"
    BACK = "back"
    LEG = "leg"
    CHEST = "chest"
    NECK = "neck"
    SHOULDER = "shoulder"
    FOOT = "foot"
    HAND = "hand"
    OTHER = "other"

class PortfolioCategory(str, Enum):
    CUSTOM = "custom"
    FLASH = "flash"
    COVER_UP = "cover_up"
    RESTORATION = "restoration"
    LETTERING = "lettering"
    OTHER = "other"

class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=100)
    name: str = Field(..., min_length=2, max_length=100)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class BookingCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., pattern=r'^\+?1?\d{9,15}$', description="Phone in E.164 format")
    tattoo_idea: str = Field(..., min_length=10, max_length=1000)
    placement: PlacementType
    budget: str = Field(..., pattern=r'^\$?\d+(-\d+)?$', description="Budget as $100 or $100-200")
    preferred_dates: str = Field(..., min_length=3, max_length=500)
    reference_photo: Optional[str] = Field(None, max_length=500)

class PortfolioCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10, max_length=2000)
    category: PortfolioCategory
    image_url: str = Field(..., max_length=500)

class TestimonialCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    rating: int = Field(..., ge=1, le=5)
    text: str = Field(..., min_length=10, max_length=1000)
    image_url: Optional[str] = Field(None, max_length=500)

class FlashTattooCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10, max_length=1000)
    price: str = Field(..., pattern=r'^\$?\d+(\.\d{2})?$', description="Price format $50 or $50.00")
    image_url: str = Field(..., max_length=500)

class BeforeAfterCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10, max_length=1000)
    before_image: str = Field(..., max_length=500)
    after_image: str = Field(..., max_length=500)

class FAQCreate(BaseModel):
    question: str = Field(..., min_length=5, max_length=500)
    answer: str = Field(..., min_length=10, max_length=2000)

@api_router.post("/auth/register")
async def register(user_data: UserRegister, response: Response):
    email = user_data.email.lower()
    existing = await db.users.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = hash_password(user_data.password)
    user_doc = {
        "email": email,
        "password_hash": hashed,
        "name": user_data.name,
        "role": "user",
        "created_at": datetime.now(timezone.utc)
    }
    result = await db.users.insert_one(user_doc)
    user_id = str(result.inserted_id)

    access_token = create_access_token(user_id, email)
    refresh_token = create_refresh_token(user_id)

    response.set_cookie(key="access_token", value=access_token, httponly=True, secure=True, samesite="Strict", max_age=900, path="/")
    response.set_cookie(key="refresh_token", value=refresh_token, httponly=True, secure=True, samesite="Strict", max_age=604800, path="/")
    
    return {"id": user_id, "email": email, "name": user_data.name, "role": "user"}

@api_router.post("/auth/login")
async def login(credentials: UserLogin, response: Response):
    email = credentials.email.lower()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    user_id = str(user["_id"])
    access_token = create_access_token(user_id, email)
    refresh_token = create_refresh_token(user_id)

    response.set_cookie(key="access_token", value=access_token, httponly=True, secure=True, samesite="Strict", max_age=900, path="/")
    response.set_cookie(key="refresh_token", value=refresh_token, httponly=True, secure=True, samesite="Strict", max_age=604800, path="/")
    
    return {"id": user_id, "email": email, "name": user.get("name"), "role": user.get("role", "user")}

@api_router.post("/auth/logout")
async def logout(response: Response, current_user: dict = Depends(get_current_user)):
    response.delete_cookie(key="access_token", path="/")
    response.delete_cookie(key="refresh_token", path="/")
    return {"message": "Logged out successfully"}

@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    return current_user

@api_router.post("/bookings")
async def create_booking(booking: BookingCreate):
    booking_doc = {
        **booking.model_dump(),
        "created_at": datetime.now(timezone.utc),
        "status": "pending"
    }
    result = await db.bookings.insert_one(booking_doc)
    
    if twilio_client:
        try:
            message_body = f"New Tattoo Booking!\n\nName: {booking.name}\nPhone: {booking.phone}\nIdea: {booking.tattoo_idea}\nPlacement: {booking.placement}\nBudget: {booking.budget}\nPreferred Dates: {booking.preferred_dates}"
            
            twilio_client.messages.create(
                body=message_body,
                from_=os.environ.get('TWILIO_PHONE_NUMBER'),
                to=os.environ.get('ARTIST_PHONE')
            )
        except Exception as e:
            logging.error(f"Failed to send SMS: {e}")
    
    return {"id": str(result.inserted_id), "message": "Booking received! I'll contact you soon."}

@api_router.get("/bookings")
async def get_bookings(current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    bookings = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return bookings

@api_router.post("/portfolio")
async def create_portfolio(item: PortfolioCreate, current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    doc = {**item.model_dump(), "created_at": datetime.now(timezone.utc)}
    result = await db.portfolio.insert_one(doc)
    return {"id": str(result.inserted_id)}

@api_router.get("/portfolio")
async def get_portfolio(category: Optional[str] = None):
    query = {"category": category} if category else {}
    items = await db.portfolio.find(query, {"_id": 0}).sort("created_at", -1).to_list(100)
    return items

@api_router.delete("/portfolio/{item_id}")
async def delete_portfolio(item_id: str, current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    try:
        oid = ObjectId(item_id)
    except (TypeError, InvalidId):
        raise HTTPException(status_code=400, detail="Invalid item ID")
    result = await db.portfolio.delete_one({"_id": oid})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"message": "Deleted"}

@api_router.post("/testimonials")
async def create_testimonial(item: TestimonialCreate, current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    doc = {**item.model_dump(), "created_at": datetime.now(timezone.utc)}
    result = await db.testimonials.insert_one(doc)
    return {"id": str(result.inserted_id)}

@api_router.get("/testimonials")
async def get_testimonials():
    items = await db.testimonials.find({}, {"_id": 0}).sort("created_at", -1).to_list(50)
    return items

@api_router.post("/flash-tattoos")
async def create_flash(item: FlashTattooCreate, current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    doc = {**item.model_dump(), "available": True, "created_at": datetime.now(timezone.utc)}
    result = await db.flash_tattoos.insert_one(doc)
    return {"id": str(result.inserted_id)}

@api_router.get("/flash-tattoos")
async def get_flash_tattoos():
    items = await db.flash_tattoos.find({"available": True}, {"_id": 0}).sort("created_at", -1).to_list(50)
    return items

@api_router.post("/before-after")
async def create_before_after(item: BeforeAfterCreate, current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    doc = {**item.model_dump(), "created_at": datetime.now(timezone.utc)}
    result = await db.before_after.insert_one(doc)
    return {"id": str(result.inserted_id)}

@api_router.get("/before-after")
async def get_before_after():
    items = await db.before_after.find({}, {"_id": 0}).sort("created_at", -1).to_list(50)
    return items

@api_router.post("/faq")
async def create_faq(item: FAQCreate, current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    doc = {**item.model_dump(), "created_at": datetime.now(timezone.utc)}
    result = await db.faqs.insert_one(doc)
    return {"id": str(result.inserted_id)}

@api_router.get("/faq")
async def get_faqs():
    items = await db.faqs.find({}, {"_id": 0}).sort("created_at", -1).to_list(50)
    return items

@api_router.get("/stats")
async def get_stats():
    portfolio_count = await db.portfolio.count_documents({})
    testimonials_count = await db.testimonials.count_documents({})
    return {
        "years_experience": 5,
        "tattoos_completed": portfolio_count if portfolio_count > 0 else 200,
        "returning_clients": 85
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    await db.users.create_index("email", unique=True)
    
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@corywile.com")
    admin_password = os.environ.get("ADMIN_PASSWORD", "CoryInk2024!")
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        hashed = hash_password(admin_password)
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hashed,
            "name": "Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc)
        })
        logger.info(f"Admin user created: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}}
        )
        logger.info(f"Admin password updated: {admin_email}")
    
    Path("/app/memory").mkdir(exist_ok=True)
    with open("/app/memory/test_credentials.md", "w") as f:
        f.write("# Test Credentials\n\n")
        f.write("## Admin Account\n")
        f.write(f"- Email: {admin_email}\n")
        f.write(f"- Password: {admin_password}\n")
        f.write(f"- Role: admin\n\n")
        f.write("## Auth Endpoints\n")
        f.write("- POST /api/auth/login\n")
        f.write("- POST /api/auth/register\n")
        f.write("- GET /api/auth/me\n")
        f.write("- POST /api/auth/logout\n")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()