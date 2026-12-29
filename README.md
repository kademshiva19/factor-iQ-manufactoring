# Nexgile FactoryIQ – Manufacturing Excellence Portal (MVP)

A starter full-stack implementation based on the two-page functional requirements supplied in the brief.

## Stack
- Frontend: React + Vite + JavaScript
- Backend: Python + FastAPI
- Database: SQLite + SQLAlchemy
- Charts: Recharts

## Included modules
- Overview dashboard with portfolio, production, quality and inventory indicators
- Program/project tracking (R&D, NPI, Production)
- Production work orders
- Quality NCR/CAPA issue register
- Supply chain inventory with minimum-stock indicators
- After-sales / RMA service cases
- Document/knowledge-center UI starter (document upload, versioning and approvals are not wired yet)
- Analytics charts

## Run locally

### 1. Backend
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend: http://127.0.0.1:8000  
API docs: http://127.0.0.1:8000/docs

### 2. Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

The backend creates `factoryiq.db` automatically and inserts sample records on first startup. Use the UI's Add buttons to create records. The frontend expects the API at `http://127.0.0.1:8000/api`.

## Important MVP boundaries
This is a functional starter, not a production-ready enterprise portal. Authentication/SSO, fine-grained role-based access, customer segregation, audit trails, document storage/versioning, notifications, ERP/MES/PLM/QMS/WMS integrations, forecasting, export jobs and real-time event streaming are not implemented. The brief names these as requirements; they need separate implementation and integration decisions before production use.
