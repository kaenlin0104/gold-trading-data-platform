import os
import pandas as pd
from datetime import datetime

CSV_DIR = os.path.join(os.path.dirname(__file__), '..', 'data')
GOLD_CSV = os.path.join(CSV_DIR, 'gold_prices.csv')
USD_CSV = os.path.join(CSV_DIR, 'usd_vnd.csv')


def _read_df(path):
    if not os.path.exists(path):
        return None
    df = pd.read_csv(path, header=None)
    df.columns = ["col1","col2","col3","col4","col5","col6"]

    # Bỏ 2 dòng đầu: Price..., Ticker...
    df = df.iloc[2:].reset_index(drop=True)

    # Gán header từ dòng "Date,,,,"
    df.columns = ["Date","Close","High","Low","Open","Volume"]
    return df


def get_gold_history():
    df = _read_df(GOLD_CSV)
    if df is None:
        return []

    # Convert dữ liệu
    df["Close"] = pd.to_numeric(df["Close"], errors="coerce")
    df["High"] = pd.to_numeric(df["High"], errors="coerce")
    df["Low"] = pd.to_numeric(df["Low"], errors="coerce")
    df["Open"] = pd.to_numeric(df["Open"], errors="coerce")

    df = df.dropna(subset=["Close"])

    return df.to_dict(orient="records")


def get_latest_gold_price():
    rows = get_gold_history()
    if not rows:
        return None
    return float(rows[-1]["Close"])


def get_usd_history():
    df = _read_df(USD_CSV)
    if df is None:
        return []

    df["Close"] = pd.to_numeric(df["Close"], errors="coerce")
    df = df.dropna(subset=["Close"])
    return df.to_dict(orient="records")


def get_latest_usd_price():
    rows = get_usd_history()
    if not rows:
        return None
    return float(rows[-1]["Close"])

