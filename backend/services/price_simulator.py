import random
from models.price_model import get_latest_gold_price

def get_simulated_gold_price():
    """Fake real-time gold price bằng cách random quanh giá CSV"""
    base = get_latest_gold_price()

    if base is None:
        return None

    # Dao động ±0.5%
    change = base * random.uniform(-0.005, 0.005)
    simulated = base + change

    return round(simulated, 2)
