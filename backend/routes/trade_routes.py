from flask import Blueprint, request, jsonify, session
from models.user_model import get_user, update_user
from models.price_model import get_latest_gold_price
from services.price_simulator import get_simulated_gold_price
from datetime import datetime

trade_bp = Blueprint("trade_bp", __name__)

# ============================
# Helper: Current user
# ============================
def current_user():
    email = session.get("user")
    if not email:
        return None
    return get_user(email)


# ============================
# POST /api/trade/execute
# ============================
@trade_bp.route("/execute", methods=["POST"])
def execute_trade():
    user = current_user()
    if not user:
        return jsonify({"error": "Not logged in"}), 401

    data = request.get_json() or {}
    side = data.get("side")
    qty = data.get("quantity")

    # Validate
    if side not in ("buy", "sell"):
        return jsonify({"error": "side must be buy or sell"}), 400

    try:
        qty = float(qty)
        if qty <= 0:
            raise ValueError()
    except:
        return jsonify({"error": "quantity invalid"}), 400

    # Use simulator price
    price = get_simulated_gold_price()
    if price is None:
        return jsonify({"error": "Cannot get price"}), 500

    # Save trade object
    trade_obj = {
        "side": side,
        "quantity": qty,
        "price": float(price),
        "timestamp": datetime.now().isoformat()
    }

    user["trades"].append(trade_obj)
    update_user(user)

    return jsonify({"status": "success", "trade": trade_obj})


# ============================
# GET /api/trade/history
# ============================
@trade_bp.route("/history")
def trade_history():
    user = current_user()
    if not user:
        return jsonify({"error": "Not logged in"}), 401
    return jsonify(user["trades"])


# ============================
# GET /api/trade/portfolio
# ============================
@trade_bp.route("/portfolio")
def portfolio():
    user = current_user()
    if not user:
        return jsonify({"error": "Not logged in"}), 401

    trades = user["trades"]
    price = get_latest_gold_price()

    position = 0
    avg_cost = 0
    realized = 0

    for t in trades:
        qty = float(t["quantity"])
        p = float(t["price"])

        if t["side"] == "buy":
            total_cost = avg_cost * position + p * qty
            position += qty
            avg_cost = total_cost / position if position > 0 else 0

        elif t["side"] == "sell":
            sell_qty = min(qty, position)  # prevent negative
            realized += (p - avg_cost) * sell_qty
            position -= sell_qty

    unrealized = (price - avg_cost) * position if position > 0 else 0

    return jsonify({
        "position": position,
        "avg_cost": avg_cost,
        "realized": realized,
        "unrealized": unrealized,
        "mark_price": price
    })


# ============================
# POST /api/trade/compute
# ============================
@trade_bp.route("/compute", methods=["POST"])
def compute_from_frontend():
    body = request.get_json() or {}
    trades = body.get("trades", [])
    price = float(body.get("price", 0))

    position = 0
    avg_cost = 0
    realized = 0

    for t in trades:
        qty = float(t["quantity"])
        p = float(t["price"])

        if t["side"] == "buy":
            cost = avg_cost * position + p * qty
            position += qty
            avg_cost = cost / position if position > 0 else 0

        else:
            sell_qty = min(qty, position)
            realized += (p - avg_cost) * sell_qty
            position -= sell_qty

    unrealized = (price - avg_cost) * position if position > 0 else 0

    return jsonify({
        "position": position,
        "avg_cost": avg_cost,
        "realized": realized,
        "unrealized": unrealized,
        "mark_price": price
    })


# ============================
# GET /api/trade/pnl/timeline
# ============================
@trade_bp.route("/pnl/timeline")
def pnl_timeline():
    user = current_user()
    if not user:
        return jsonify({"error": "Not logged in"}), 401

    trades = user["trades"]
    pnl_list = []

    position = 0
    avg_cost = 0
    realized = 0

    for t in trades:
        qty = float(t["quantity"])
        p = float(t["price"])

        if t["side"] == "buy":
            total_cost = avg_cost * position + p * qty
            position += qty
            avg_cost = total_cost / position if position > 0 else 0

        else:
            sell_qty = min(qty, position)
            realized += (p - avg_cost) * sell_qty
            position -= sell_qty

        pnl_list.append({
            "timestamp": t["timestamp"],
            "realized": realized,
            "position": position
        })

    return jsonify(pnl_list)
