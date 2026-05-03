# FASHIONLAS Luxury E-commerce
<img width="800" height="450" alt="Vibecoding-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/fb4a09a7-d0e5-49b9-af2b-a96117d1b1c9" />

FASHIONLAS is a cohesive, multi-page luxury fashion website featuring a modern storefront, an editorial "About Me" page, a contact system, and a Python-powered AI Concierge.

## Overview
This project was built from the ground up to demonstrate a full-stack e-commerce architecture. It emphasizes high-end, minimalist design (Obsidian, Champagne Gold, and Pure White) coupled with smooth, dynamic animations like shifting CSS gradients and cubic-bezier scroll reveals. 

The application is structured as a **Single-Container deployment** ready for Google Cloud Run, where a FastAPI Python backend serves both the API endpoints and the static frontend assets.

## Tech Stack

### Frontend
- **HTML5**: Multi-page semantic structure (`index.html`, `about.html`, `contact.html`, `checkout.html`).
- **CSS3 (Vanilla)**: Features Glassmorphism UI (translucent, blurred headers), CSS variables for theming, complex keyframe animations (`gradientGlow`), and responsive CSS Grid/Flexbox layouts.
- **JavaScript (Vanilla)**: 
  - Manages a global shopping cart persisted in the browser's `localStorage`.
  - Handles UI state (slide-out cart drawer, floating chat window).
  - Uses the `IntersectionObserver` API to trigger scroll-based fade-in animations.
  - Communicates asynchronously with the backend using the `Fetch API`.

### Backend
- **FastAPI (Python)**: High-performance web framework used to build the API.
  - Serves the frontend static files using `fastapi.staticfiles.StaticFiles`.
  - Provides a `GET /products` endpoint returning the 15 luxury items.
  - Exposes a `POST /process-payment` endpoint that mocks a secure 2-second payment gateway delay using `asyncio.sleep`.
  - Exposes a `POST /chat` endpoint that acts as a dummy **AI Concierge**, using keyword matching ("material", "price", "delivery") to return sophisticated responses.
- **Pydantic**: Used extensively in FastAPI to validate all incoming data payloads (Cart JSON, Contact Form, Chat messages).
- **Uvicorn**: The ASGI web server used to run the FastAPI application.

### Infrastructure / Deployment
- **Docker**: The application is containerized using a `Dockerfile` based on `python:3.9-slim`, packaging both the frontend and backend together.
- **Google Cloud Run**: The architecture and Dockerfile are specifically tailored to be deployed serverlessly to Google Cloud Run, utilizing the `$PORT` environment variable.

## How to Run Locally

### Prerequisites
Make sure you have Python 3.9+ installed on your machine.

### 1. Install Dependencies
Navigate to the root of the project and install the backend requirements:
```bash
cd backend
pip install -r requirements.txt
cd ..
```

### 2. Start the Server
Run the FastAPI application using Uvicorn. Because the backend is configured to mount the `frontend` folder, you only need to run this single command from the project root:
```bash
uvicorn backend.main:app --reload --port 8000
```

### 3. View the Site
Open your web browser and navigate to:
**http://localhost:8000**

## Google Cloud Run Deployment
To deploy this project to Google Cloud Run:
1. Ensure the Google Cloud CLI (`gcloud`) is installed and authenticated (`gcloud auth login`).
2. Run the deployment command from the project root:
```bash
gcloud run deploy fashionlas --source . --allow-unauthenticated
```
