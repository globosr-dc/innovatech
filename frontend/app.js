// Este script intenta conectarse al backend para demostrar "Integracion Front -> Back"
// En produccion, cambiaremos esta URL por la del Balanceador de AWS.
const BACKEND_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000/api' 
    : '/api'; // En ECS usaremos rutas relativas o la URL del ALB

fetch(BACKEND_URL)
    .then(response => response.json())
    .then(data => {
        document.getElementById('status').innerText = data.mensaje + " (Conexion Exitosa)";
        document.getElementById('status').style.color = "#16a34a"; // Verde
    })
    .catch(error => {
        console.error("Error al conectar con el backend:", error);
        document.getElementById('status').innerText = "Error: No se pudo conectar con el Backend.";
        document.getElementById('status').style.color = "#dc2626"; // Rojo
    });