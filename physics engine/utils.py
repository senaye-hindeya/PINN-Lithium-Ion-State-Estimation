import torch
import matplotlib.pyplot as plt

def physics_loss(prediction, inputs):
    """
    Computes the physics-informed loss (PINN).
    This is what train.py is looking for.
    """
    # Ensure inputs track gradients for physics calculations
    inputs.requires_grad_(True)
    
    # Get the derivative of SoH with respect to the input features
    gradients = torch.autograd.grad(
        outputs=prediction,
        inputs=inputs,
        grad_outputs=torch.ones_like(prediction),
        create_graph=True,
        retain_graph=True,
        only_inputs=True
    )[0]
    
    # Assuming column 0 is 'Cycles'. d(SoH)/d(Cycle)
    # Physical constraint: SoH should generally decrease (negative gradient)
    dsoh_dcycle = gradients[:, 0]
    
    # Residual: Penalize the model if the degradation rate is positive or erratic
    # This acts as a 'smoothness' and 'monotonicity' constraint
    physics_residual = dsoh_dcycle + 0.0005 
    
    return torch.mean(physics_residual**2)

def scale_data(data):
    """Normalize inputs."""
    return (data - data.min()) / (data.max() - data.min() + 1e-6)

def plot_extrapolation(model, history):
    """
    Visualize the PINN performance.
    """
    plt.style.use('ggplot')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 6))
    
    # Prepare Extrapolation Data (0 to 1500 cycles)
    test_cycles = torch.linspace(0, 1500, 200).view(-1, 1)
    temp_room = torch.full_like(test_cycles, 25.0)
    temp_hot = torch.full_like(test_cycles, 45.0)
    
    model.eval()
    with torch.no_grad():
        soh_25 = model(torch.cat((test_cycles, temp_room), dim=1))
        soh_45 = model(torch.cat((test_cycles, temp_hot), dim=1))

    # Plot 1: Health Projections
    ax1.axvspan(0, 600, color='green', alpha=0.1, label='Training Zone')
    ax1.axvspan(600, 1500, color='red', alpha=0.05, label='Extrapolation Zone')
    
    ax1.plot(test_cycles.numpy(), soh_25.numpy(), label="25°C", color='#3498db', lw=2)
    ax1.plot(test_cycles.numpy(), soh_45.numpy(), label="45°C", color='#e67e22', lw=2, linestyle='--')
    
    ax1.set_title("SoH Extrapolation", fontweight='bold')
    ax1.set_xlabel("Cycles")
    ax1.set_ylabel("Health (SoH)")
    ax1.set_ylim(0.2, 1.1)
    ax1.legend()

    # Plot 2: Training History
    ax2.plot(history, color='#2ecc71')
    ax2.set_yscale('log')
    ax2.set_title("Convergence (Log Loss)", fontweight='bold')
    ax2.set_xlabel("Epochs")
    
    plt.tight_layout()
    plt.show()