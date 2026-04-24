const express = require('express');
const crypto = require('crypto');
require('dotenv').config();

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --- ENDPOINT 1: GENERAR DATOS DE PAGO PARA REACT ---
app.post('/api/get-payment-token', (req, res) => {
    const { usuario, factura, valor, descripcion } = req.body;

    if (!usuario || !factura || !valor || !descripcion) {
        return res.status(400).json({
            error: "Faltan datos obligatorios"
        });
    }

    const llave = process.env.API_KEY;
    //const baseUrl = process.env.BASE_URL;

    // usuario + factura + valor + llave
    const cadena = `${usuario}${factura}${valor}${llave}`;
    const token = crypto.createHash('md5').update(cadena).digest('hex');

    res.json({
        usuario: usuario,
        factura: factura,
        valor: valor,
        descripcionFactura: descripcion,
        token: token,
        urlRetorno: `${process.env.BASE_URL}/respuesta`,
        urlConfirmacion: `${process.env.BASE_URL}/api/webhook-tucompra`
    });
});

// --- ENDPOINT 2: WEBHOOK (Confirmación de TuCompra) ---
app.post('/api/webhook-tucompra', (req, res) => {
    const data = req.body;
    
    if (data.estado === '1') {
        console.log(`¡Pago exitoso para la factura: ${data.factura}!`);
    } else {
        console.log(`Pago fallido o pendiente: ${data.mensaje}`);
    }

    res.status(200).send('OK');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));