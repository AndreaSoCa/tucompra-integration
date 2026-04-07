const express = require('express');
const crypto = require('crypto');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/create-signature', (req, res) => {
    const { factura, valor } = req.body;
    const llaveEncripcion = process.env.API_KEY; 
    const merchantId = process.env.MERCHANT_ID;

    // Si el orden cambia, el Checksum será inválido.
    const cadenaParaCifrar = `${factura}${valor}${llaveEncripcion}`;

    const checksum = crypto
        .createHash('sha512')
        .update(cadenaParaCifrar)
        .digest('hex');

    console.log("--- NUEVA SOLICITUD DE PAGO ---");
    console.log("Cadena generada:", cadenaParaCifrar);
    console.log("Checksum SHA-512:", checksum);

    // Respondemos a React con los datos necesarios para armar el formulario
    res.json({
        checksum,
        merchantId
    });
});

app.post('/webhook', (req, res) => {
    console.log("--- NOTIFICACIÓN RECIBIDA DE TU COMPRA ---");
    console.log(req.body); 
    res.status(200).send("OK RECIBIDO");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor Node corriendo en el puerto ${PORT}`);
});