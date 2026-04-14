import React, { useState } from 'react';

function App() {
  const [monto, setMonto] = useState("");
  const [numFactura, setNumFactura] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarPago = async (e) => {
    e.preventDefault();
    if (!monto || !numFactura) return alert("Completa ambos campos");

    setCargando(true);
    try {
      const response = await fetch('/api/get-payment-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          valor: monto, 
          factura: numFactura 
        }),
      });

      const data = await response.json();

      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://demover3-1.tucompra.net/tc3/app/inputs/compra.jsp'; 

      Object.entries(data).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();

    } catch (error) {
      alert("Error al conectar con el servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px', width: '300px' }}>
        <h3>Datos de Pago</h3>
        
        <label>Número de Factura:</label>
        <input 
          type="text" 
          value={numFactura} 
          onChange={(e) => setNumFactura(e.target.value)} 
          style={{ width: '100%', marginBottom: '15px', padding: '8px' }}
        />

        <label>Monto a Pagar:</label>
        <input 
          type="number" 
          value={monto} 
          onChange={(e) => setMonto(e.target.value)} 
          style={{ width: '100%', marginBottom: '20px', padding: '8px' }}
        />

        <button 
          onClick={manejarPago} 
          disabled={cargando}
          style={{ width: '100%', padding: '10px', backgroundColor: '#27ae60', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          {cargando ? 'Procesando...' : 'Ir a pagar'}
        </button>
      </div>
    </div>
  );
}

export default App;