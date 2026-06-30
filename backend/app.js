const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Endpoint solicitado por la pauta para comprobar comunicacion
app.get('/api', (req, res) => {
    res.json({
        status: "OK",
        mensaje: "Respuesta desde el contenedor Backend en AWS ECS",
        timestamp: new Date()
    });
});

// Logs en consola requeridos por la pauta (CloudWatch los leera automaticamente)
app.listen(port, () => {
    console.log(`🚀 Servidor backend corriendo en el puerto ${port}`);
    console.log(`📋 Monitoreo inicializado correctamente.`);
});