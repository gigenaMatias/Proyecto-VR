const fs = require('fs');
const https = require('https');
const express = require('express');
const path = require('path');
const app = express();

// Ruta a tu archivo .pfx exportado
const options = {
  pfx: fs.readFileSync(path.join(__dirname, 'certificados/localhost.pfx')),
  passphrase: '1234' // la contraseña que pusiste al exportar
};

// Servir archivos estáticos de la carpeta del proyecto
app.use(express.static(path.join(__dirname)));

// Forzar que siempre cargue index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Iniciar servidor HTTPS
https.createServer(options, app).listen(5500, () => {
  console.log('Servidor HTTPS corriendo en https://192.168.0.193:5500');
});