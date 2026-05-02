import asyncio
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="FASHIONLAS API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for the frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Models ---
class CartItem(BaseModel):
    id: int
    name: str
    price: float
    quantity: int

class PaymentRequest(BaseModel):
    items: List[CartItem]
    total_amount: float
    customer_name: str
    customer_email: str

class ChatMessage(BaseModel):
    message: str

class ContactForm(BaseModel):
    name: str
    email: str
    inquiry_type: str
    message: str

# --- Dummy Data ---
PRODUCTS = [
    {
        "id": 1,
        "name": "Obsidian Silk Dress",
        "price": 2450.00,
        "image_url": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
        "description": "A stunning evening dress crafted from pure Italian silk in deep obsidian."
    },
    {
        "id": 2,
        "name": "Champagne Cashmere Coat",
        "price": 3800.00,
        "image_url": "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&q=80&w=800",
        "description": "Hand-sourced cashmere tailored to perfection in our signature champagne gold."
    },
    {
        "id": 3,
        "name": "White Linen Suit",
        "price": 1950.00,
        "image_url": "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800",
        "description": "Breathable, lightweight pure white linen, perfect for the Riviera."
    },
    {
        "id": 4,
        "name": "Gold Accent Handbag",
        "price": 1200.00,
        "image_url": "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800",
        "description": "Minimalist leather handbag featuring champagne gold hardware."
    },
    {
        "id": 5,
        "name": "Midnight Velvet Blazer",
        "price": 1850.00,
        "image_url": "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&q=80&w=800",
        "description": "Luxurious midnight blue velvet blazer with sharp tailoring."
    },
    {
        "id": 6,
        "name": "Emerald Silk Blouse",
        "price": 850.00,
        "image_url": "https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&q=80&w=800",
        "description": "Flowing emerald silk blouse with a delicate collar."
    },
    {
        "id": 7,
        "name": "Tailored Wool Trousers",
        "price": 950.00,
        "image_url": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800",
        "description": "Classic grey wool trousers tailored for a perfect fit."
    },
    {
        "id": 8,
        "name": "Camel Hair Trench Coat",
        "price": 3200.00,
        "image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
        "description": "Iconic camel hair trench coat, a staple for any wardrobe."
    },
    {
        "id": 9,
        "name": "Sapphire Evening Gown",
        "price": 4500.00,
        "image_url": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=800",
        "description": "Breathtaking sapphire blue evening gown with intricate detailing."
    },
    {
        "id": 10,
        "name": "Leather Oxford Shoes",
        "price": 1100.00,
        "image_url": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
        "description": "Handcrafted leather oxford shoes polished to perfection."
    },
    {
        "id": 11,
        "name": "Cashmere Turtleneck",
        "price": 1400.00,
        "image_url": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800",
        "description": "Ultra-soft cashmere turtleneck in a versatile cream hue."
    },
    {
        "id": 12,
        "name": "Diamond Tennis Bracelet",
        "price": 8500.00,
        "image_url": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
        "description": "Exquisite diamond tennis bracelet set in platinum."
    },
    {
        "id": 13,
        "name": "Silk Pocket Square",
        "price": 150.00,
        "image_url": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&q=80&w=800",
        "description": "Hand-rolled silk pocket square with a subtle geometric print."
    },
    {
        "id": 14,
        "name": "Suede Loafers",
        "price": 890.00,
        "image_url": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
        "description": "Comfortable yet stylish suede loafers in rich espresso."
    },
    {
        "id": 15,
        "name": "Monogrammed Leather Tote",
        "price": 2100.00,
        "image_url": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800",
        "description": "Spacious leather tote with personalized monogram options."
    }
]

# --- Endpoints ---
@app.get("/products")
async def get_products():
    return PRODUCTS

@app.post("/process-payment")
async def process_payment(request: PaymentRequest):
    # Simulate a 2-second delay for processing
    await asyncio.sleep(2)
    return {
        "status": "success",
        "message": "Payment Successful. Thank you for shopping with FASHIONLAS.",
        "order_details": {
            "total": request.total_amount,
            "items_count": len(request.items)
        }
    }

@app.post("/chat")
async def chat_concierge(chat: ChatMessage):
    msg = chat.message.lower()
    
    response_text = ""
    
    if "material" in msg or "fabric" in msg or "silk" in msg or "cashmere" in msg:
        response_text = "Our pieces are meticulously crafted from the finest Italian silk and hand-sourced cashmere to ensure unparalleled luxury."
    elif "price" in msg or "cost" in msg or "how much" in msg:
        response_text = "Our exclusive collection ranges from $1,200 to $4,000+, reflecting the exquisite craftsmanship and premium materials."
    elif "shipping" in msg or "delivery" in msg:
        response_text = "We offer complimentary white-glove delivery worldwide on all orders."
    elif "hello" in msg or "hi" in msg:
        response_text = "Welcome to FASHIONLAS. I am your personal AI Concierge. How may I assist you with your wardrobe today?"
    else:
        response_text = "I am here to assist you with any inquiries regarding our collections, sizing, or materials. How can I help you elevate your style?"
        
    return {"reply": response_text}

@app.post("/contact-submit")
async def submit_contact(form: ContactForm):
    # In a real app, this would save to a DB or send an email
    return {"status": "success", "message": f"Thank you, {form.name}. We have received your inquiry and our concierge team will reach out to {form.email} shortly."}

# --- Static Files Configuration ---
import os
from fastapi.staticfiles import StaticFiles

# Resolve the absolute path to the frontend directory
frontend_dir = os.path.join(os.path.dirname(__file__), "..", "frontend")

# Mount the frontend directory to serve the static files (html, css, js)
app.mount("/", StaticFiles(directory=frontend_dir, html=True), name="frontend")
