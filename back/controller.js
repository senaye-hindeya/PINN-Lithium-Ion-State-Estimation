/**
 * Simple Node.js Controller using 'child_process'
 * This acts as the bridge between your React Dashboard and Python PINN.
 */

const express = require('express');
const { spawn } = require('child_process');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/pinn-predict', (req, res) => {
    // 1. Get data from React (e.g., Temperature, Voltage, SOC)
    const { temperature, voltage } = req.body;

    // 2. Spawn the Python process
    // We pass arguments as a stringified JSON to make it easy for Python to read
    const python = spawn('python3', [
        '../python_engine/inference.py', 
        JSON.stringify({ temperature, voltage })
    ]);

    let resultData = '';
    let errorData = '';

    // 3. Listen for Python's output (stdout)
    python.stdout.on('data', (data) => {
        resultData += data.toString();
    });

    // 4. Listen for Python errors
    python.stderr.on('data', (data) => {
        errorData += data.toString();
    });

    // 5. When Python finishes, send data back to React
    python.on('close', (code) => {
        if (code !== 0) {
            return res.status(500).json({ error: 'Python error', details: errorData });
        }
        try {
            const jsonResponse = JSON.parse(resultData);
            res.json(jsonResponse);
        } catch (e) {
            res.status(500).json({ error: 'Failed to parse Python output', raw: resultData });
        }
    });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Controller running on port ${PORT}`));