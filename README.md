# Gold Trading Simulator - Full Demo

## Setup (Windows / macOS / Linux)

1. Clone project and open terminal inside `gold-trading-simulator/backend`

2. Create environment (recommended):
   - conda:
     ```
     conda create -n goldapp python=3.10 -y
     conda activate goldapp
     ```
   - or venv:
     ```
     python -m venv .venv
     source .venv/bin/activate   # mac/linux
     .venv\Scripts\activate      # windows
     ```

3. Install dependencies:

4. Run server (from backend/):

5. Open browser:
- Recommended: `http://127.0.0.1:5000/` → login/register → dashboard
- If using VS Code Live Server you can also open `frontend/index.html` but prefer Flask route.

6. For demo remote: `ngrok http 5000`

## Quick demo flow
- Register user -> login -> dashboard
- Buy/sell (market orders) -> portfolio JSON updated at `backend/data/portfolios/<username>.json`
- Chart updates every 5s
