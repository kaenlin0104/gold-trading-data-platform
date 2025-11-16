def format_vnd(value):
    """Định dạng số thành dạng VND: 1.234.567 VND"""
    try:
        return f"{int(round(float(value))):,} VND".replace(",", ".")
    except Exception:
        return str(value)


def format_usd(value):
    """Định dạng USD"""
    try:
        return f"${float(value):,.2f}"
    except Exception:
        return str(value)


def safe_float(x):
    """Chuyển đổi an toàn: nếu lỗi trả về 0"""
    try:
        return float(x)
    except:
        return 0.0


def convert_usd_to_vnd(usd_value, usd_rate):
    """USD → VND"""
    try:
        return float(usd_value) * float(usd_rate)
    except:
        return 0


def convert_ounce_to_gram(ounce):
    """Vàng quốc tế tính theo ounce → gram. 1oz = 31.1035g"""
    try:
        return float(ounce) * 31.1035
    except:
        return 0


def percent_diff(new, old):
    """% thay đổi giữa 2 giá"""
    try:
        return ((float(new) - float(old)) / float(old)) * 100
    except:
        return 0


def calc_profit(buy_price, sell_price, quantity):
    """Tính lãi/lỗ"""
    try:
        buy_price = float(buy_price)
        sell_price = float(sell_price)
        qty = float(quantity)
        return (sell_price - buy_price) * qty
    except:
        return 0
