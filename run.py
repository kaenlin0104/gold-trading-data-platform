from backend.app import flask_app
# Đối tượng này sẽ được file run.py sử dụng.

# Tạo đối tượng app ngay khi package 'backend' được import.
# Đối tượng này sẽ được file run.py sử dụng.
ok = create_app()
if __name__ == "__main__":
    ok.run(debug=True)