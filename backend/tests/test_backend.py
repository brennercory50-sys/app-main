"""Backend API tests for Cory Wile Tattoos website."""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://smoke-and-steel.preview.emergentagent.com").rstrip("/")
ADMIN_EMAIL = "admin@corywile.com"
ADMIN_PASSWORD = "CoryInk2024!"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def admin_session(session):
    r = session.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    data = r.json()
    assert data.get("role") == "admin"
    assert "access_token" in session.cookies
    return session


# --- Public GET endpoints ---
class TestPublicEndpoints:
    def test_stats(self, session):
        r = session.get(f"{BASE_URL}/api/stats")
        assert r.status_code == 200
        d = r.json()
        assert "years_experience" in d and "tattoos_completed" in d and "returning_clients" in d

    def test_portfolio(self, session):
        r = session.get(f"{BASE_URL}/api/portfolio")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_testimonials(self, session):
        r = session.get(f"{BASE_URL}/api/testimonials")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_flash_tattoos(self, session):
        r = session.get(f"{BASE_URL}/api/flash-tattoos")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_before_after(self, session):
        r = session.get(f"{BASE_URL}/api/before-after")
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_faq(self, session):
        r = session.get(f"{BASE_URL}/api/faq")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# --- Auth ---
class TestAuth:
    def test_login_invalid(self):
        r = requests.post(f"{BASE_URL}/api/auth/login", json={"email": "wrong@x.com", "password": "bad"})
        assert r.status_code == 401

    def test_login_admin_and_me(self):
        s = requests.Session()
        r = s.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
        assert r.status_code == 200
        # Check httpOnly cookie
        assert "access_token" in s.cookies
        me = s.get(f"{BASE_URL}/api/auth/me")
        assert me.status_code == 200
        assert me.json()["email"] == ADMIN_EMAIL
        assert me.json()["role"] == "admin"

    def test_me_unauth(self):
        r = requests.get(f"{BASE_URL}/api/auth/me")
        assert r.status_code == 401


# --- Booking ---
class TestBooking:
    def test_create_booking_public(self, session):
        payload = {
            "name": "TEST_Customer",
            "phone": "+13867803508",
            "tattoo_idea": "TEST sleeve dragon",
            "placement": "arm",
            "budget": "$500",
            "preferred_dates": "next month"
        }
        r = session.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and "message" in data

    def test_get_bookings_requires_admin(self):
        r = requests.get(f"{BASE_URL}/api/bookings")
        assert r.status_code == 401

    def test_get_bookings_admin(self, admin_session):
        r = admin_session.get(f"{BASE_URL}/api/bookings")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# --- Admin CRUD ---
class TestAdminCRUD:
    def test_portfolio_requires_auth(self):
        r = requests.post(f"{BASE_URL}/api/portfolio", json={"title": "x", "description": "x", "category": "Custom", "image_url": "http://x"})
        assert r.status_code == 401

    def test_create_portfolio_admin(self, admin_session):
        r = admin_session.post(f"{BASE_URL}/api/portfolio", json={
            "title": "TEST_Portfolio", "description": "test desc",
            "category": "Custom", "image_url": "https://example.com/img.jpg"
        })
        assert r.status_code == 200
        assert "id" in r.json()
        # verify GET returns it
        items = admin_session.get(f"{BASE_URL}/api/portfolio").json()
        assert any(i.get("title") == "TEST_Portfolio" for i in items)

    def test_create_testimonial_admin(self, admin_session):
        r = admin_session.post(f"{BASE_URL}/api/testimonials", json={
            "name": "TEST_Reviewer", "rating": 5, "text": "Great!"
        })
        assert r.status_code == 200

    def test_create_flash_admin(self, admin_session):
        r = admin_session.post(f"{BASE_URL}/api/flash-tattoos", json={
            "title": "TEST_Flash", "description": "d", "price": "$150", "image_url": "https://example.com/x.jpg"
        })
        assert r.status_code == 200

    def test_create_before_after_admin(self, admin_session):
        r = admin_session.post(f"{BASE_URL}/api/before-after", json={
            "title": "TEST_BA", "description": "d",
            "before_image": "https://example.com/b.jpg", "after_image": "https://example.com/a.jpg"
        })
        assert r.status_code == 200

    def test_create_faq_admin(self, admin_session):
        r = admin_session.post(f"{BASE_URL}/api/faq", json={
            "question": "TEST Q?", "answer": "TEST A"
        })
        assert r.status_code == 200
