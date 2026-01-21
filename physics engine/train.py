import os
import torch
import torch.nn as nn
import torch.optim as optim
import numpy as np
import matplotlib.pyplot as plt

# --- FIX FOR OMP ERROR #15 ---
# This bypasses the duplicate library initialization error on Windows
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

# ---------------------------------------------------------
# 1. Model Architecture
# ---------------------------------------------------------
class BatteryPINN(nn.Module):
    """
    A Physics-Informed Neural Network for Battery State of Health (SoH).
    """
    def __init__(self, input_dim=1, hidden_dim=32, output_dim=1):
        super(BatteryPINN, self).__init__()
        # We use Tanh activation because it is twice differentiable, 
        # which is essential for computing physics residuals.
        self.net = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.Tanh(),
            nn.Linear(hidden_dim, hidden_dim),
            nn.Tanh(),
            nn.Linear(hidden_dim, output_dim)
        )

    def forward(self, x):
        return self.net(x)

# ---------------------------------------------------------
# 2. Physics-Informed Loss Function
# ---------------------------------------------------------
def physics_loss(model, t_collocation, degradation_rate=0.02):
    """
    Enforces the ODE: d(SoH)/dt = -k * SoH
    """
    # Ensure gradients can be computed for the input time points
    t_collocation.requires_grad_(True)
    soh_pred = model(t_collocation)
    
    # Compute derivative d(SoH)/dt using autograd
    d_soh_dt = torch.autograd.grad(
        soh_pred, t_collocation,
        grad_outputs=torch.ones_like(soh_pred),
        create_graph=True,
        retain_graph=True
    )[0]
    
    # Residual: d(SoH)/dt + k*SoH = 0
    # A perfect model following the physics will have a residual of 0
    residual = d_soh_dt + degradation_rate * soh_pred
    return torch.mean(residual**2)

# ---------------------------------------------------------
# 3. Training Loop
# ---------------------------------------------------------
def train_model():
    # 1. Setup Device
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Using device: {device}")

    model = BatteryPINN().to(device)
    # Using a slightly higher learning rate for PINNs often helps initial convergence
    optimizer = optim.Adam(model.parameters(), lr=0.002)
    
    # 2. Data Preparation
    # Training data (simulated noisy measurements up to t=0.8)
    t_data = torch.linspace(0, 0.8, 20).view(-1, 1).to(device)
    soh_data = torch.exp(-0.02 * t_data) + 0.002 * torch.randn_like(t_data)
    
    # Physics/Collocation points (where we enforce the ODE, extending to t=1.2)
    t_physics = torch.linspace(0, 1.2, 100).view(-1, 1).to(device)

    # 3. Training Loop
    epochs = 3000
    for epoch in range(epochs + 1):
        optimizer.zero_grad()
        
        # Loss Component A: Supervised Data Loss (MSE)
        pred_data = model(t_data)
        loss_data = nn.MSELoss()(pred_data, soh_data)
        
        # Loss Component B: Physics Constraint Loss
        loss_p = physics_loss(model, t_physics)
        
        # Total Loss: Weighting the physics is a hyperparameter (lambda=0.1 here)
        total_loss = loss_data + 0.1 * loss_p
        
        total_loss.backward()
        optimizer.step()
        
        if epoch % 500 == 0:
            print(f"Epoch {epoch:4d} | Total: {total_loss.item():.8f} | Data: {loss_data.item():.8f} | Physics: {loss_p.item():.8f}")

    # 4. Final Evaluation & Visualization
    model.eval()
    with torch.no_grad():
        # Test the model further into the future (t=2.0) to see extrapolation
        t_test = torch.linspace(0, 2.0, 200).view(-1, 1).to(device)
        soh_final = model(t_test).cpu().numpy()
        
        plt.figure(figsize=(12, 6))
        plt.scatter(t_data.cpu(), soh_data.cpu(), color='red', alpha=0.6, label='Noisy Measurements')
        plt.plot(t_test.cpu(), soh_final, label='PINN Prediction (Physics Informed)', color='blue', linewidth=2)
        
        # Ground Truth Comparison (Exact solution to the ODE)
        ground_truth = np.exp(-0.02 * t_test.cpu().numpy())
        plt.plot(t_test.cpu(), ground_truth, '--', color='black', alpha=0.5, label='Theoretical Truth')

        plt.axvline(x=0.8, color='green', linestyle=':', label='Training Data End')
        plt.title("Battery Degradation: PINN Extrapolation vs. Theoretical Truth")
        plt.xlabel("Time (Normalized Cycles)")
        plt.ylabel("State of Health (SoH)")
        plt.legend()
        plt.grid(True, which='both', linestyle='--', alpha=0.5)
        plt.show()

if __name__ == "__main__":
    train_model()