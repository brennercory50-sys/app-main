# Audit Action Plan - Quick Reference

## 🔴 CRITICAL (Security Blocking) - DO FIRST

### 1. Fix Insecure Cookies (15 min)
**File:** `backend/server.py`  
**Lines:** 153, 172  
**Change:**
```python
# BEFORE (INSECURE)
response.set_cookie(..., secure=False, samesite="lax", ...)

# AFTER (SECURE)
response.set_cookie(..., secure=True, samesite="Strict", ...)
```

### 2. Validate ObjectId Before Query (20 min)
**File:** `backend/server.py`  
**Line:** 235  
**Change:**
```python
# BEFORE
await db.portfolio.delete_one({"_id": ObjectId(item_id)})

# AFTER
try:
    oid = ObjectId(item_id)
except (TypeError, InvalidId):
    raise HTTPException(status_code=400, detail="Invalid ID format")
await db.portfolio.delete_one({"_id": oid})
```

### 3. Add Enum Validation (30 min)
**File:** `backend/server.py`  
**Lines:** 86-130  
**Add:**
```python
from enum import Enum

class PlacementType(str, Enum):
    ARM = "arm"
    BACK = "back"
    LEG = "leg"
    CHEST = "chest"
    NECK = "neck"

class BookingCreate(BaseModel):
    name: str
    phone: str  # Should validate phone format
    tattoo_idea: str
    placement: PlacementType  # Changed from str
    budget: str
    preferred_dates: str
    reference_photo: Optional[str] = None
```

### 4. Generate Dependency Lock Files (10 min)
**Frontend:**
```bash
cd frontend
npm install --package-lock-only
npm audit
```

**Backend:**
```bash
pip install pip-audit
pip-audit -r requirements.txt
```

---

## 🟠 HIGH (Functional/Security) - DO THIS WEEK

### 5. Add Protected Routes (1 hour)
**File:** `frontend/src/App.js`  
**Add Protection:**
```javascript
// Create ProtectedRoute component
const ProtectedRoute = ({ element, requiredRole }) => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" />;
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" />;
  }
  
  return element;
};

// Use in App.js
<Route path="/admin" element={
  <ProtectedRoute element={<AdminPage />} requiredRole="admin" />
} />
```

### 6. Add Rate Limiting (2 hours)
**File:** `backend/server.py`  
**Add:**
```bash
pip install slowapi
```

**Code:**
```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@api_router.post("/auth/login")
@limiter.limit("5/minute")
async def login(request: Request, credentials: UserLogin, response: Response):
    # existing code
```

### 7. Remove Unused Dependencies (1 hour)
**File:** `backend/requirements.txt`  
**Remove lines:**
- `stripe==15.1.0`
- `litellm==1.80.0`
- `google-genai==2.6.0`
- `pandas==3.0.3`
- `pillow==12.2.0`
- `google-api-python-client==2.196.0`
- `google-auth-httplib2==0.4.0`
- `google-auth==2.53.0`
- `google-api-core==2.30.3`
- `google-generativeai==0.8.6`
- `google-ai-generativelanguage==0.6.15`

**Then:**
```bash
pip install -r requirements.txt
```

### 8. Add Input Validation (2 hours)
**File:** `backend/server.py`  
**Add Phone Validation:**
```python
from pydantic import Field
import re

class BookingCreate(BaseModel):
    phone: str = Field(..., pattern=r'^\+?1?\d{9,15}$')
    budget: str = Field(..., pattern=r'^\$?\d+')
    # ... rest of fields
```

### 9. Create Environment Template (15 min)
**File:** Create `.env.example`
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=tattoo_app
JWT_SECRET=your-secret-key-here-min-32-chars
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE_NUMBER=+1XXXXXXXXXX
ARTIST_PHONE=+1XXXXXXXXXX
```

### 10. Add Error Handler Middleware (1.5 hours)
**File:** `backend/server.py`  
**Add:**
```python
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=400,
        content={"detail": "Invalid request data"}
    )

@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    logging.error(f"Unhandled error: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"}
    )
```

---

## 🟡 MEDIUM (Code Quality) - THIS MONTH

### 11. Refactor Backend Structure (8 hours)
**Create new files:**

**`backend/config.py`**
```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MONGO_URL: str
    DB_NAME: str
    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 15
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    ENVIRONMENT: str = "development"

settings = Settings()
```

**`backend/models.py`** - Move all Pydantic models  
**`backend/routes/auth.py`** - Auth endpoints  
**`backend/routes/bookings.py`** - Booking endpoints  
**`backend/routes/portfolio.py`** - Portfolio endpoints  
**`backend/services/auth_service.py`** - Auth logic  
**`backend/services/notification_service.py`** - SMS/email  
**`backend/middleware/auth.py`** - JWT parsing

**`backend/main.py`** - Simplified app setup

### 12. Add Type Hints to Backend (3 hours)
```python
from typing import Optional, List
from datetime import datetime

async def get_portfolio(category: Optional[str] = None) -> List[dict]:
    query = {"category": category} if category else {}
    items = await db.portfolio.find(query).to_list(100)
    return items
```

### 13. Write Backend Tests (6 hours)
**`backend/tests/test_auth.py`** - Auth flow  
**`backend/tests/test_bookings.py`** - Booking creation  
**`backend/tests/test_portfolio.py`** - Portfolio CRUD  

```python
import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_user_registration(client: AsyncClient):
    response = await client.post("/api/auth/register", json={
        "email": "test@example.com",
        "password": "SecurePass123!",
        "name": "Test User"
    })
    assert response.status_code == 200
    assert "id" in response.json()
```

### 14. Add Frontend Tests (4 hours)
**`frontend/src/__tests__/auth.test.js`**
```javascript
import { render, screen } from '@testing-library/react';
import { LoginPage } from '@/pages/LoginPage';

test('renders login form', () => {
  render(<LoginPage />);
  expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
});
```

### 15. Add Logging (2 hours)
```python
import logging
from pythonjsonlogger import jsonlogger

logger = logging.getLogger(__name__)
handler = logging.StreamHandler()
formatter = jsonlogger.JsonFormatter()
handler.setFormatter(formatter)
logger.addHandler(handler)

# In auth endpoints:
logger.info("User login attempt", extra={"email": credentials.email})
logger.error("Login failed", extra={"email": credentials.email, "reason": "invalid_password"})
```

---

## 🔵 LOW (Nice to Have) - LATER

### 16. Add Swagger Documentation (2 hours)
```python
from fastapi.openapi.utils import get_openapi

def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema
    # ... generate schema
    app.openapi_schema = openapi_schema
    return app.openapi_schema

app.openapi = custom_openapi
```

### 17. Add CI/CD Pipeline (3 hours)
**`.github/workflows/test.yml`**
```yaml
name: Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
      - run: pip install -r backend/requirements.txt
      - run: pytest backend/
      - run: cd frontend && npm install && npm test
```

### 18. Add Performance Monitoring (2 hours)
```bash
pip install prometheus-client
```

### 19. Set Up Docker (2 hours)
**`Dockerfile`** for containerization

### 20. Create Deployment Guide (1 hour)
**`DEPLOYMENT.md`** with instructions for production

---

## Timeline Estimate

| Phase | Time | Tasks |
|-------|------|-------|
| **Critical Security** | 1.5 hours | 1-4 |
| **High Priority** | 12 hours | 5-10 |
| **Medium Priority** | 24 hours | 11-15 |
| **Low Priority** | 8 hours | 16-20 |
| **TOTAL** | ~46 hours | All |

**Can be done incrementally - start with Critical, then High.**

---

## Validation Checklist

After completing fixes:

- [ ] Backend server runs without errors
- [ ] Frontend builds without warnings
- [ ] All tests pass (backend + frontend)
- [ ] `npm audit` shows 0 vulnerabilities
- [ ] `pip-audit` shows 0 vulnerabilities
- [ ] ESLint runs with 0 errors
- [ ] MyPy type checking passes
- [ ] Authentication flow works end-to-end
- [ ] Admin pages require login + admin role
- [ ] Rate limiting blocks spam requests
- [ ] Cookies are sent with Secure flag

---

**Status:** Ready to start fixing  
**Estimated Completion:** 2-3 weeks (if done in phases)
