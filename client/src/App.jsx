import axios from 'axios';

function App() {
  const BACKEND_URL = "https://studious-space-disco-q7q4qqx969xh9qp4-3001.app.github.dev";

  const handlePayment = async () => {
    try {
      const orderData = {
        factura: "1001", 
        valor: "100"  
      };

      const response = await axios.post(`${BACKEND_URL}/api/create-signature`, orderData);
      const { checksum, merchantId } = response.data;

      // CREACIÓN DEL FORMULARIO POST
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://demover3-1.tucompra.net/tc3/app/inputs/compra.jsp';

      const fields = {
        usuario: merchantId,
        factura: orderData.factura,
        valor: orderData.valor,
        descripcionFactura: "Pago de prueba Proyecto Personal",
        checksum: checksum,
        url_respuesta: window.location.origin,
        url_confirmacion: `${BACKEND_URL}/webhook` 
      };

      Object.entries(fields).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();

    } catch (error) {
      console.error("Error al procesar el pago:", error);
      alert("No se pudo conectar con el servidor de pagos.");
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>Finalizar Compra</h1>
      <div style={{ border: '1px solid #ddd', padding: '20px', display: 'inline-block', borderRadius: '10px' }}>
        <h3>Total a pagar: $500 COP</h3>
        <button 
          onClick={handlePayment}
          style={{ 
            backgroundColor: '#28a745', 
            color: 'white', 
            padding: '12px 24px', 
            border: 'none', 
            borderRadius: '5px', 
            fontSize: '18px',
            cursor: 'pointer' 
          }}
        >
          Pagar con Tu Compra
        </button>
      </div>
    </div>
  );
}

export default App;