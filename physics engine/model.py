

import torch
import torch.nn as nn

class BatteryPINN(nn.Module):
    def __init__(self):
        super(BatteryPINN, self).__init__()
        self.net = nn.Sequential(
            nn.Linear(2, 64), 
            nn.Tanh(),
            nn.Linear(64, 64),
            nn.Tanh(),
            nn.Linear(64, 1)
        )

    def forward(self, x):
        return self.net(x)

def physics_loss(model, cycles, temps, predicted_soh):
    """
    Enforces d(SoH)/d(Cycles) <= 0.
    """
    cycles.requires_grad = True
    # Compute gradient of output w.r.t cycle input
    dsoh_dcycle = torch.autograd.grad(
        predicted_soh, cycles, 
        grad_outputs=torch.ones_like(predicted_soh),
        create_graph=True
    )[0]
    
    # Penalize positive gradients (where health increases)
    # Using ReLU to only catch values > 0
    monotonicity_penalty = torch.mean(torch.relu(dsoh_dcycle))
    return monotonicity_penalty * 0.5 # Increased weight for stronger extrapolation