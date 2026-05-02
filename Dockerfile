FROM python:3.9-slim

# Set working directory
WORKDIR /app

# Copy requirements and install
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the backend code
COPY backend/ ./backend/

# Copy the frontend code
COPY frontend/ ./frontend/

# Expose the port that Cloud Run uses
EXPOSE 8080

# Command to run the application (Cloud Run uses the PORT environment variable)
CMD uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-8080}
