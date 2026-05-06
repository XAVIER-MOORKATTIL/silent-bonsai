import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [status, setStatus] = useState("Checking Firmament...");

  useEffect(() => {
    // THE UNIVERSAL HANDSHAKE
    axios.get('https://silent-bonsai-heart.onrender.com/api/conferment')
      .then(res => setStatus(res.data.message))
      .catch(err => setStatus("404: BRIDGE BROKEN"));
  }, []);

  return (
    <div style={{ backgroundColor: '#000', color: '#0f0', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: 'monospace' }}>
      <h1>DIGITAL FIRMAMENT SYSTEM</h1>
      <div style={{ border: '1px solid #0f0', padding: '20px', borderRadius: '10px' }}>
        <h2>XAVIER: MASTER OF ENGINEERING</h2>
        <p style={{ fontSize: '24px' }}>STATUS: <span style={{ color: '#fff', fontWeight: 'bold' }}>{status}</span></p>
      </div>
      <p style={{ marginTop: '20px' }}>MANUAL LABOUR: ABSOLUTELY NO</p>
    </div>
  );
}

export default App;