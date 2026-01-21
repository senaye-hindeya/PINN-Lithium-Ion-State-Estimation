# import pandas as pd
# from flask import Flask, jsonify
# from flask_cors import CORS

# # This is your "Engine"
# app = Flask(__name__)
# CORS(app) 

# # 1. SETUP: Load the NASA Data
# # This is the "API" part. We are serving the NASA data to the frontend.
# DATA_PATH = 'battery_data.csv'

# try:
#     # Load the specific NASA dataset
#     df = pd.read_csv(DATA_PATH)
#     # Ensure columns match NASA naming: 'Voltage_measured', 'Temperature_measured', etc.
#     print(f"Successfully loaded {len(df)} rows of NASA data.")
# except Exception as e:
#     print(f"Error loading CSV: {e}")
#     # Fallback to keep the app from crashing if file is missing
#     df = pd.DataFrame({
#         'voltage': [3.7], 'temp': [25], 'capacity': [1.8], 'cycle': [1]
#     })

# # Global index to keep track of our "playback"
# playback_pointer = 0

# @app.route('/api/status', methods=['GET'])
# def get_battery_status():
#     global playback_pointer
    
#     # 2. THE PLAYBACK LOGIC
#     # Fetch the current row from the NASA dataset
#     row = df.iloc[playback_pointer].to_dict()
    
#     # 3. THE "AI" PART (Logic happens here)
#     # In a real scenario, you'd do: prediction = model.predict(row)
#     # For now, we calculate a simple health percentage based on NASA capacity
#     # NASA batteries usually start at ~2.0Ah and fail at 1.4Ah
#     current_cap = row.get('Capacity', 1.8)
#     health_pct = max(0, min(100, ((current_cap - 1.4) / (2.0 - 1.4)) * 100))

#     # Move to the next row for the next time the frontend calls
#     playback_pointer = (playback_pointer + 1) % len(df)
    
#     return jsonify({
#         "voltage": row.get('Voltage_measured', 0),
#         "temperature": row.get('Temperature_measured', 0),
#         "capacity": current_cap,
#         "cycle": row.get('Cycle', 0),
#         "health_prediction": round(health_pct, 2),
#         "status": "Normal" if health_pct > 20 else "Replace Battery"
#     })

# if __name__ == '__main__':
#     # Run the server on port 5000
#     app.run(host='0.0.0.0', port=5000)

# import pandas as pd
# from flask import Flask, jsonify
# from flask_cors import CORS
# import time

# app = Flask(__name__)
# CORS(app)

# # Load your processed NASA dataset
# # Replace 'processed_battery_data.csv' with your actual filename
# try:
#     df = pd.read_csv('processed_battery_data.csv')
#     print("Dataset loaded successfully!")
# except:
#     print("Dataset not found, using simulation mode.")
#     df = None

# # We use a counter to simulate the progression of time
# data_index = 0

# @app.route('/api/status')
# def get_status():
#     global data_index
    
#     if df is not None:
#         # Get the current row
#         row = df.iloc[data_index % len(df)]
#         data_index += 1
        
#         return jsonify({
#             "health_prediction": round(float(row['SOH'] * 100), 2), # Assuming SOH is 0-1
#             "temperature": round(float(row['Temperature_measured']), 2),
#             "voltage": round(float(row['Voltage_measured']), 2),
#             "capacity": round(float(row['Capacity']), 3),
#             "cycle": int(row['Cycle'])
#         })
#     else:
#         # Fallback: Static with slight random jitter so you see movement
#         import random
#         return jsonify({
#             "health_prediction": 94.2,
#             "temperature": round(32.5 + random.uniform(-0.1, 0.1), 2),
#             "voltage": round(3.85 + random.uniform(-0.02, 0.02), 2),
#             "capacity": 1.82
#         })

# if __name__ == '__main__':
#     app.run(port=5000, debug=True)

# ---------------------------------------------------------
# Data loading from a local battery CSV file
# ---------------------------------------------------------

import pandas as pd
import os
import requests
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Configuration
DATASET_FILENAME = "battery_data.csv"
# Example NASA B0005 dataset URL (or any CSV URL you prefer)
DATASET_URL = "https://raw.githubusercontent.com/brunofm/nasa-battery-dataset/master/cleaned_data/B0005.csv"

class BatteryDataStreamer:
    def __init__(self):
        self.df = None
        self.current_index = 0
        self.is_simulation = False
        self.load_data()

    def load_data(self):
        # Step 1: Check if file exists locally
        if os.path.exists(DATASET_FILENAME):
            print(f"--- [LOCAL] Loading {DATASET_FILENAME} ---")
            self.df = pd.read_csv(DATASET_FILENAME)
        else:
            # Step 2: Try to fetch from URL and SAVE locally
            print(f"--- [FETCH] {DATASET_FILENAME} not found. Downloading from URL... ---")
            try:
                response = requests.get(DATASET_URL, timeout=10)
                if response.status_code == 200:
                    with open(DATASET_FILENAME, 'wb') as f:
                        f.write(response.content)
                    self.df = pd.read_csv(DATASET_FILENAME)
                    print(f"--- [SUCCESS] Dataset saved to disk. ---")
                else:
                    raise Exception("URL Unreachable")
            except Exception as e:
                print(f"--- [WARNING] Could not fetch data: {e}. Entering Simulation Mode. ---")
                self.is_simulation = True

    def get_next_reading(self):
        if self.is_simulation or self.df is None:
            # Fallback algorithmic data
            self.current_index += 1
            return {
                "voltage": round(3.7 + (0.1 * (self.current_index % 5)), 3),
                "temperature": round(25.0 + (0.5 * (self.current_index % 10)), 2),
                "health_prediction": 98.5,
                "source": "Simulation"
            }
        
        # Playback from the CSV
        if self.current_index >= len(self.df):
            self.current_index = 0 # Loop the dataset
        
        row = self.df.iloc[self.current_index]
        self.current_index += 1
        
        # Adjust keys based on your specific CSV column names
        # Standard NASA columns: 'voltage_battery', 'temp_battery', 'current_battery'
        return {
            "voltage": round(float(row.get('voltage_battery', 0)), 3),
            "temperature": round(float(row.get('temp_battery', 0)), 2),
            "current": round(float(row.get('current_battery', 0)), 3),
            "health_prediction": round(float(row.get('SOH', 100)), 2),
            "source": "Local Dataset",
            "index": self.current_index
        }

streamer = BatteryDataStreamer()

@app.route('/api/status')
def get_status():
    return jsonify(streamer.get_next_reading())

if __name__ == '__main__':
    # Running on 5000 is standard for Flask
    app.run(host='0.0.0.0', port=5000, debug=True)