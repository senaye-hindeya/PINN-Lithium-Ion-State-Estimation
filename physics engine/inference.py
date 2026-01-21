import torch
import json
import sys

# 1. DEFINE THE ARCHITECTURE
# The inference script must have the same "shape" (layers) as the training script
class BatteryPINN(torch.nn.Module):
    def __init__(self):
        super(BatteryPINN, self).__init__()
        self.hidden = torch.nn.Linear(2, 20) # Input: Temp, Voltage
        self.output = torch.nn.Linear(20, 1) # Output: SOC (State of Charge)

    def forward(self, x):
        x = torch.relu(self.hidden(x))
        return self.output(x)

def run_inference(input_data):
    try:
        # 2. THE "KNOWLEDGE" IMPORT
        # This is the 'Notebook' saved by your training script.
        # It contains the exact weights and math constants found during training.
        model = BatteryPINN()
        model.load_state_dict(torch.load('battery_model_weights.pth'))
        model.eval() # Set to evaluation mode

        # 3. PREPARE INPUT (From Node.js/React)
        # Convert raw numbers into a Tensor (math format)
        temp = input_data['temp']
        voltage = input_data['voltage']
        input_tensor = torch.tensor([[temp, voltage]], dtype=torch.float32)

        # 4. PREDICT
        with torch.no_grad():
            prediction = model(input_tensor)
            result = prediction.item()

        # 5. SEND BACK TO NODE.JS
        # We print to stdout so the Node controller can 'read' it
        print(json.dumps({"soc": result, "status": "success"}))

    except Exception as e:
        print(json.dumps({"error": str(e), "status": "failed"}))

if __name__ == "__main__":
    # Get the data sent from your Node.js server
    if len(sys.argv) > 1:
        raw_input = json.loads(sys.argv[1])
        run_inference(raw_input)