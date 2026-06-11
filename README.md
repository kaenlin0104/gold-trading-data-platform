# Gold Trading Simulator (Data Pipeline Version)

## 🚀 Overview

This project simulates a gold trading platform with an integrated data pipeline for processing financial data.

Instead of a simple web application, the system is designed with a **data engineering approach**, including data ingestion, transformation, and storage layers.

---

## 🧱 Architecture

```
Data Source (CSV / External Data)
        ↓
Data Pipeline (Ingestion → Transformation → Loading)
        ↓
PostgreSQL Database
        ↓
Flask API (Backend Services)
        ↓
Frontend Dashboard (Visualization & Trading Simulation)
```

---

## ⚙️ Tech Stack

* Python (Flask, Pandas)
* PostgreSQL (Docker)
* REST API
* HTML/CSS/JavaScript (Frontend)
* Ngrok (Demo deployment)

---

## 🔄 Data Pipeline

The project implements a basic ETL pipeline:

* **Ingestion**: Load raw gold price and exchange rate data from CSV sources
* **Transformation**: Clean, normalize, and compute derived metrics (e.g., price conversion)
* **Loading**: Store processed data into a relational database

> This pipeline simulates real-world data processing workflows in financial systems.

---

## 📊 Features

* User authentication (register/login)
* Simulated gold trading (buy/sell)
* Portfolio tracking
* Real-time chart updates (polling)
* Backend API for financial data queries

---

## 🧪 Demo Flow

1. Register → Login
2. Access dashboard
3. View gold price trends
4. Execute buy/sell orders
5. Portfolio updates dynamically

---

## 🧠 Data Engineering Notes

* Transitioned from file-based storage (JSON/CSV) to structured data processing pipeline
* Designed modular backend with services and data layers
* Implemented ETL workflow for financial data handling

---

## ⚠️ Work in Progress

* Integrating Apache Airflow for pipeline orchestration
* Encountered environment-specific issues during setup (Windows + SQLite/PostgreSQL configuration)
* Actively working on stabilizing scheduling and orchestration layer

> This reflects real-world challenges when setting up data infrastructure.

---

## 📌 Future Improvements

* Full Airflow DAG for automated scheduling
* Data warehouse integration (Snowflake / BigQuery)
* Streaming pipeline (Kafka)
* Advanced analytics (volatility, forecasting)

---

## 🤝 Discussion

This project is actively evolving toward a full **Data Engineering system**.

Open to discussion and feedback on:

* Pipeline design
* Data architecture
* Orchestration strategies
