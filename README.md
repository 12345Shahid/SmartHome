# Smart Home Energy Monitor

A comprehensive solution for real-time monitoring of home energy consumption and environmental conditions. This application provides a dashboard to visualize temperature and power usage data simulated from IoT sensors.

## Features

- **Real-time Monitoring**: Visualizes temperature and power usage data instantly via WebSockets.
- **Historical Analysis**: Interactive charts to track trends over time using Recharts.
- **Data Persistence**: Robust storage of sensor data using SQLite for long-term analysis.
- **Responsive Design**: Designed to work across various devices.

## Technology Stack

- **Backend**: Python, Django, Django Channels (WebSockets), Django REST Framework.
- **Frontend**: React, Recharts, Vite.
- **Protocol**: Asynchronous WebSocket communication and REST API.

## Getting Started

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
    source venv/bin/activate  # On Windows: venv\Scripts\activate

    # Install dependencies
    pip install -r requirements.txt

    # Migrate database
    python manage.py migrate

    # Run server
    python manage.py runserver
    ```

3.  **Frontend Setup**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

4.  **Access the Application**
    Open your browser and navigate to `http://localhost:5173`. The backend API runs on `http://localhost:8000`.

## Contributing

Contributions are welcome. Please submit a pull request with detailed information on changes.

## License

This project is licensed under the MIT License.
