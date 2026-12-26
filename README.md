# AgroSmart 🌾

![AgroSmart](https://img.shields.io/badge/AgroSmart-Precision%20Agriculture-1a3c2e?style=flat-square)
![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite-22c55e?style=flat-square)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express%205-16a34a?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%20%2B%20PostGIS-336791?style=flat-square)
![AI](https://img.shields.io/badge/AI-TensorFlow%20%2B%20Flask%20%2B%20Gemini-f59e0b?style=flat-square)

**AgroSmart** is a precision agriculture platform featuring multimodal AI plant disease diagnostics (TensorFlow & Flask with Grad-CAM heatmaps), GIS land management with interactive mapping, weather-linked NPK fertilizer recommendations, live mandi market price tracking, and a bilingual farming assistant (AgroBot powered by Google Gemini).

## Project Structure

- **`/client`**: React 19 + Vite + Tailwind CSS web application.
- **`/server`**: Node.js / Express 5 REST API connected to PostgreSQL with the PostGIS extension via Sequelize ORM.
- **`/ai`**: Python Flask + TensorFlow microservice for multimodal plant disease detection, Grad-CAM explainability, and treatment recommendations.
- **`/database`**: PostgreSQL SQL schemas and setup guide.
- **`/agrosmart-env`**: OpenEnv precision agriculture simulation environment.
- **`AgroSmart_Project_Report.md`**: Comprehensive technical documentation and architecture report.
- **`app.py`**: Unified launcher script to start the AI service, backend, and frontend simultaneously.
- **`inference.py`**: Standalone precision agriculture AI baseline script.
- **`docker-compose.yml`**: Multi-service Docker Compose setup (PostgreSQL/PostGIS, AI service, backend, frontend).
- **`render.yaml`**: Render deployment blueprint.

## Quickstart Guide

### Prerequisites
1. **Node.js** (v18+)
2. **Python 3.10+**
3. **PostgreSQL 15+** with the **PostGIS** extension installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Kaartikkkk/AgroSmart.git
   cd AgroSmart
   ```

2. Copy the example `.env` files and populate them with your secrets:
   ```bash
   cp .env.example .env
   cp server/.env.example server/.env
   ```

3. Make sure PostgreSQL is running and create the `agrosmart` database:
   ```bash
   createdb agrosmart
   ```

4. Install dependencies (if not already installed):
   ```bash
   cd client && npm install && cd ..
   cd server && npm install && cd ..
   cd ai && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt && cd ..
   ```

5. Start the unified application:
   ```bash
   python3 app.py
   ```
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:5002
   - **AI Service**: http://localhost:5001

### Docker Compose

Alternatively, run the full stack with Docker Compose:
```bash
docker compose up --build
```

## AI Inference Engine

To run the standalone AI baseline engine, ensure your `OPENAI_API_KEY` is set in the root `.env` file and run:
```bash
python3 inference.py
```

## Documentation

- See [AgroSmart_Project_Report.md](./AgroSmart_Project_Report.md) for the complete architecture, database schema, API reference, and ML evaluation report.
- See [database/setup.md](./database/setup.md) for database setup details.
