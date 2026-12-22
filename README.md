# Mock ITR Agent Dashboard

This project contains:
- `frontend/`: React + Vite static dashboard, ready for Cloudflare Pages.
- `backend/`: Your FastAPI mock taxpayer API, retained as a separate backend service.

## 1. Preview the frontend locally

Install Node.js (LTS), then:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite.

## 2. Deploy the frontend to Cloudflare Pages

1. Create a GitHub repository and upload the contents of this project.
2. In Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository.
4. Set the **Root directory** to `frontend`.
5. Framework preset: **Vite**.
6. Build command: `npm run build`.
7. Build output directory: `dist`.
8. Deploy.

The dashboard currently uses the five mock records bundled in the frontend. It is a static demo and does not call the FastAPI service yet.

## 3. Run the FastAPI backend separately

For local testing:

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
```

Set an API key in the backend environment before starting it:

```bash
# Windows PowerShell
$env:ITR_API_KEY="replace-with-a-long-random-secret"
uvicorn main:app --reload
```

```bash
# macOS/Linux
export ITR_API_KEY="replace-with-a-long-random-secret"
uvicorn main:app --reload
```

API docs: `http://127.0.0.1:8000/docs`

For a public working application, deploy the FastAPI backend to a Python-compatible host (or adapt it for Cloudflare Workers), then connect the frontend to that API. Do not expose the API key in browser JavaScript. Add an authenticated server-side proxy before connecting private taxpayer data.

## Important

All supplied records are fictional demo data. Do not publish real PAN, bank account, phone, email, or taxpayer information. The frontend currently displays those mock values publicly by design.
