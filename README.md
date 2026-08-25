# Smart Home Energy Monitor (Django WebSockets + React)

A comprehensive real-time IoT monitoring solution for home energy consumption. This application leverages Python's `asyncio` and `Django Channels` to stream simulated sensor data (temperature and power) via WebSockets to a React frontend, which visualizes the live data stream using `Recharts`.

## 🎯 Purpose
To showcase advanced Python asynchronous programming, WebSocket integration (`AsyncWebsocketConsumer`), and live React data visualization, bridging the gap between backend event streams and frontend UI reactivity.

## 📸 Architecture & Workflow

```mermaid
sequenceDiagram
    participant React as "React Frontend (Recharts)"
    participant WS as "Django Channels (WebSocket)"
    participant DB as "SQLite Database"
    participant Sensor as "asyncio Task (BijliChor)"

    React->>WS: "Connect (ws://localhost:8000/ws/energy/)"
    WS-->>React: "Connection Accepted"
    
    rect rgb(30, 30, 30)
    Note over WS, Sensor: "Background Task Triggered"
    WS->>Sensor: "asyncio.create_task(fek_bhai())"
    end
    
    loop "Every 2 seconds"
        Sensor->>DB: "@database_sync_to_async: save_kar_le()"
        Sensor->>WS: "Payload JSON (garmi, taqat)"
        WS->>React: "WebSocket send()"
        React->>React: "Update Recharts State (max 20 points)"
    end
```

## ✨ Features

- **Real-Time Data Streaming**: Utilizes Django Channels' `AsyncWebsocketConsumer` to maintain persistent bidirectional communication with the client.
- **Asynchronous Background Tasks**: Uses Python's native `asyncio.create_task()` to run a continuous data simulation loop without blocking the main event thread.
- **Synchronous DB Bridging**: Securely writes generated data to the SQLite database using the `@database_sync_to_async` decorator inside the async consumer.
- **Live React Visualization**: The frontend intercepts the WebSocket messages and smoothly plots the temperature and power data on a rolling line chart via `Recharts`, capping the history to prevent memory leaks.

> [!NOTE]
> *Code Style Note: You may occasionally notice unconventional or non-English variable naming conventions (e.g., `BijliChor`, `garmi`, `taqat`, `dataKaDher`) throughout my repositories. This is an intentional stylistic experiment—a personal signature that adds a layer of character to the underlying robust logic.*

## ⚙️ Getting Started

### Prerequisites
- Python 3.10+
- Node.js 16+

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/12345Shahid/SmartHome.git
    cd SmartHome
    ```

2.  **Backend Setup**
    ```bash
    # Create virtual environment
    python -m venv venv
    source venv/bin/activate

    # Install dependencies
    pip install -r requirements.txt

    # Migrate database
    python manage.py migrate

    # Run Daphne ASGI server
    python manage.py runserver
    ```

3.  **Frontend Setup**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

4.  **Access the Application**
    Open your browser and navigate to `http://localhost:5173`. 

## 📜 License
MIT License
