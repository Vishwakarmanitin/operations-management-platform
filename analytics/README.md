# Sales Analytics Service

A Flask-based analytics service that processes sales CSV files and generates revenue insights using Pandas and Plotly.

## Features
- CSV upload and validation
- Revenue breakdown by region
- Top 5 salespeople by revenue
- Summary statistics
- Interactive Plotly chart data

## Setup

```bash
cd analytics
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Service runs at `http://localhost:5001`.

## API Endpoints

- `GET /health` – Service health check
- `POST /analyze` – Upload a CSV file for analysis

## CSV Format

Required columns: `salesperson`, `revenue`, `region`.

Example:

```csv
salesperson,revenue,region
Amit,50000,West
Priya,75000,North
```

## Testing

```bash
curl.exe -X POST http://localhost:5001/analyze -F "file=@sample_sales.csv"
```