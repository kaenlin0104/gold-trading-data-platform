from flask import Flask, render_template
import os

# Import Blueprints
from routes.auth_routes import auth_bp
from routes.data_routes import data_bp
from routes.trade_routes import trade_bp
from routes.dashboard_routes import dashboard_bp


def create_app():
    app = Flask(
        __name__,
        template_folder="templates",
        static_folder="static"
    )

    # Secret Key
    app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret")

    # Register Blueprints
    app.register_blueprint(auth_bp, url_prefix="/auth")
    app.register_blueprint(data_bp, url_prefix="/api")
    app.register_blueprint(trade_bp, url_prefix="/api/trade")
    app.register_blueprint(dashboard_bp, url_prefix="/dashboard")

    @app.route("/")
    def index():
        return render_template("index.html")

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
