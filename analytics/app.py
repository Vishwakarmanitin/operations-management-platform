
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import plotly.express as px
import plotly.utils
import json

app = Flask(__name__)
CORS(app)


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "success": True,
        "message": "Sales Analytics Service is running"
    }), 200


@app.route("/analyze", methods=["POST"])
def analyze_sales():
    try:
        if "file" not in request.files:
            return jsonify({
                "success": False,
                "message": "Please upload a CSV file"
            }), 400

        file = request.files["file"]

        if not file.filename or not file.filename.lower().endswith(".csv"):
            return jsonify({
                "success": False,
                "message": "Only CSV files are supported"
            }), 400

        df = pd.read_csv(file)

        required_columns = {"salesperson", "revenue", "region"}

        if not required_columns.issubset(df.columns):
            return jsonify({
                "success": False,
                "message": "CSV must contain salesperson, revenue, and region columns"
            }), 400

        if df.empty:
            return jsonify({
                "success": False,
                "message": "CSV file contains no records"
            }), 400

        df["revenue"] = pd.to_numeric(df["revenue"], errors="coerce")

        if df["revenue"].isna().any():
            return jsonify({
                "success": False,
                "message": "Revenue must contain valid numeric values"
            }), 400

        if df[["salesperson", "region"]].isna().any().any():
            return jsonify({
                "success": False,
                "message": "Salesperson and region cannot be empty"
            }), 400

        df["salesperson"] = df["salesperson"].astype(str).str.strip()
        df["region"] = df["region"].astype(str).str.strip()

        if (df["salesperson"] == "").any() or (df["region"] == "").any():
            return jsonify({
                "success": False,
                "message": "Salesperson and region cannot be empty"
            }), 400

        # Revenue by region
        region_revenue = (
            df.groupby("region")["revenue"]
            .sum()
            .reset_index()
            .sort_values("revenue", ascending=False)
        )

        # Top salespeople
        salesperson_revenue = (
            df.groupby("salesperson")["revenue"]
            .sum()
            .reset_index()
            .sort_values("revenue", ascending=False)
            .head(5)
        )

        # Summary statistics
        summary = {
            "total_revenue": round(float(df["revenue"].sum()), 2),
            "total_sales": int(len(df)),
            "total_salespeople": int(df["salesperson"].nunique()),
            "total_regions": int(df["region"].nunique()),
            "average_revenue": round(float(df["revenue"].mean()), 2)
        }

        # Plotly charts
        region_chart = px.bar(
            region_revenue,
            x="region",
            y="revenue",
            title="Revenue by Region",
            labels={"region": "Region", "revenue": "Revenue"}
        )

        salesperson_chart = px.bar(
            salesperson_revenue,
            x="salesperson",
            y="revenue",
            title="Top 5 Salespeople",
            labels={"salesperson": "Salesperson", "revenue": "Revenue"}
        )

        return jsonify({
            "success": True,
            "summary": summary,
            "revenue_by_region": region_revenue.to_dict(orient="records"),
            "top_salespeople": salesperson_revenue.to_dict(orient="records"),
            "charts": {
                "region_chart": json.loads(
                    region_chart.to_json()
                ),
                "salesperson_chart": json.loads(
                    salesperson_chart.to_json()
                )
            }
        }), 200

    except pd.errors.EmptyDataError:
        return jsonify({
            "success": False,
            "message": "CSV file is empty or contains no column headers"
        }), 400

    except Exception as error:
        app.logger.exception("Sales analysis failed")
        return jsonify({
            "success": False,
            "message": "Unable to process the sales data"
        }), 500


import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port, debug=False)
