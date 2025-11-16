import os
BASE_DIR = os.path.dirname(os.path.dirname(__file__))
DATA_DIR = os.path.join(BASE_DIR, 'data')
TRADES_FILE = os.path.join(DATA_DIR, 'trades.json')
USERS_FILE = os.path.join(DATA_DIR, 'users.json')


# Make sure data dir exists
os.makedirs(DATA_DIR, exist_ok=True)