from flask import Blueprint, render_template, request, redirect, url_for, flash, session, jsonify
from models.user_model import create_user, authenticate_user

auth_bp = Blueprint("auth_bp", __name__)


@auth_bp.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        email = request.form.get("email")
        password = request.form.get("password")

        ok, msg = create_user(email, password)
        flash(msg, "success" if ok else "error")

        if ok:
            return redirect(url_for("auth_bp.login"))

    return render_template("register.html")


@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form.get("email")
        password = request.form.get("password")

        ok, user = authenticate_user(email, password)

        if ok:
            session["user"] = user["email"]
            flash("Đăng nhập thành công!", "success")
            return redirect(url_for("dashboard_bp.dashboard_page"))
        else:
            flash("Sai email hoặc mật khẩu!", "error")

    return render_template("login.html")


@auth_bp.route("/logout")
def logout():
    session.clear()
    flash("Đã đăng xuất!", "info")
    return redirect(url_for("auth_bp.login"))
@auth_bp.route("api/user/me")
def api_user_me():
    if "user" not in session:
        return jsonify({"error": "Not logged in"}), 401

    return jsonify({
        "email": session["user"]
    })

