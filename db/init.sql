CREATE DATABASE IF NOT EXISTS innovatech_db;
USE innovatech_db;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (nombre, email) VALUES 
('Gabriel DevOps', 'gabriel@innovatech.cl'),
('Usuario1 DevOps', 'usuario1@innovatech.cl');