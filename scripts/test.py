import yfinance as yf
import os
from datetime import date

DATA_DIR = "backend/data"
os.makedirs(DATA_DIR, exist_ok=True)

today = date.today().strftime("%Y-%m-%d")

print("Đang tải dữ liệu giá vàng (SGU=F)...")
gold_prices = yf.download("SGU=F", start="2010-01-01", end=today)
gold_prices.to_csv(os.path.join(DATA_DIR, "gold_prices.csv"))
print(f"Đã lưu {len(gold_prices)} dòng giá vàng.")

print("\nĐang tải dữ liệu tỷ giá USD/VND (VND=X)...")
usd_vnd = yf.download("VND=X", start="2010-01-01", end=today)
usd_vnd.to_csv(os.path.join(DATA_DIR, "usd_vnd.csv"))
print(f"Đã lưu {len(usd_vnd)} dòng tỷ giá.")

print("\nCập nhật dữ liệu xong!")
