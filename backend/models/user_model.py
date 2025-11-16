import os
import json
from werkzeug.security import generate_password_hash, check_password_hash

USER_FILE = os.path.join(os.path.dirname(__file__), "..", "data", "users.json")


# Load Users
def load_users():
    if not os.path.exists(USER_FILE):
        return []
    with open(USER_FILE, "r", encoding="utf-8") as f:
        try:
            return json.load(f)
        except:
            return []


# Save Users
def save_users(users):
    with open(USER_FILE, "w", encoding="utf-8") as f:
        json.dump(users, f, indent=4)


# Register User
def create_user(email, password):
    users = load_users()

    # Check duplicate
    for u in users:
        if u["email"] == email:
            return False, "Email đã tồn tại"

    hashed = generate_password_hash(password)

    user_obj = {
        "email": email,
        "password": hashed,
        "trades": []          # mỗi user có trade riêng
    }

    users.append(user_obj)
    save_users(users)
    return True, "Đăng ký thành công"


# Login
def authenticate_user(email, password):
    users = load_users()

    for u in users:
        if u["email"] == email and check_password_hash(u["password"], password):
            return True, u  # trả về user
    return False, None


# Lấy user theo email
def get_user(email):
    users = load_users()
    for u in users:
        if u["email"] == email:
            return u
    return None


# Update user (sau khi trade)
def update_user(user):
    users = load_users()
    for i, u in enumerate(users):
        if u["email"] == user["email"]:
            users[i] = user
            break
    save_users(users)
import os
import json
from werkzeug.security import generate_password_hash, check_password_hash

USER_FILE = os.path.join(os.path.dirname(__file__), "..", "data", "users.json")


# Load Users
def load_users():
    if not os.path.exists(USER_FILE):
        return []
    with open(USER_FILE, "r", encoding="utf-8") as f:
        try:
            return json.load(f)
        except:
            return []


# Save Users
def save_users(users):
    with open(USER_FILE, "w", encoding="utf-8") as f:
        json.dump(users, f, indent=4)


# Register User
def create_user(email, password):
    users = load_users()

    # Check duplicate
    for u in users:
        if u["email"] == email:
            return False, "Email đã tồn tại"

    hashed = generate_password_hash(password)

    user_obj = {
        "email": email,
        "password": hashed,
        "trades": []          # mỗi user có trade riêng
    }

    users.append(user_obj)
    save_users(users)
    return True, "Đăng ký thành công"


# Login
def authenticate_user(email, password):
    users = load_users()

    for u in users:
        if u["email"] == email and check_password_hash(u["password"], password):
            return True, u  # trả về user
    return False, None


# Lấy user theo email
def get_user(email):
    users = load_users()
    for u in users:
        if u["email"] == email:
            return u
    return None


# Update user (sau khi trade)
def update_user(user):
    users = load_users()
    for i, u in enumerate(users):
        if u["email"] == user["email"]:
            users[i] = user
            break
    save_users(users)
