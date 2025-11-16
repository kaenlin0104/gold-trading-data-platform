from flask import Blueprint, jsonify, request
from models.price_model import (
    get_gold_history,
    get_usd_history,
    get_latest_gold_price,
    get_latest_usd_price
)
from services.price_simulator import get_simulated_gold_price

data_bp = Blueprint("data_bp", __name__)


# -----------------------
# GOLD HISTORY + DATE FILTER
# -----------------------
@data_bp.route("/gold/data")
def gold_data():
    start = request.args.get("start")
    end = request.args.get("end")

    raw = get_gold_history()  # ❗ Không truyền tham số

    # Nếu không có dữ liệu
    if not raw:
        return jsonify([])

    filtered = []
    for r in raw:
        d = r["Date"]              # đúng key trong your CSV
        if start and d < start:
            continue
        if end and d > end:
            continue

        # format về dạng Chart.js
        filtered.append({
            "Date": r["Date"],
            "Open": float(r["Open"]),
            "High": float(r["High"]),
            "Low": float(r["Low"]),
            "Close": float(r["Close"]),
            "Volume": float(r["Volume"]) if r["Volume"] else 0
        })

    return jsonify(filtered)


# -----------------------
# USD HISTORY
# -----------------------
@data_bp.route("/usd/data")
def usd_data():
    return jsonify(get_usd_history())


# -----------------------
# SIMULATED LATEST GOLD PRICE
# -----------------------
@data_bp.route("/gold/price")
def gold_price():
    price = get_simulated_gold_price()
    return jsonify({"gold_price": price})


# -----------------------
# LATEST USD PRICE
# -----------------------
@data_bp.route("/usd/price")
def usd_price():
    price = get_latest_usd_price()
    return jsonify({"usd_price": price})
