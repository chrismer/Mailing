const { render } = require('@react-email/render');
const React = require('react');
const fs = require('fs');
const path = require('path');

// Importar la plantilla (necesitaremos compilar TypeScript primero)
async function exportHTML() {
  try {
    // Cargar el componente compilado
    const CambioSimSeguridad = require('./dist/emails/cambio-sim-seguridad.js').default;
    
    // Renderizar con props de ejemplo
    const html = render(React.createElement(CambioSimSeguridad, {
      numeroTelefono: '11 1234-5678'
    }));
    
    // Crear directorio de salida si no existe
    const outDir = path.join(__dirname, 'out');
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir);
    }
    
    // Escribir archivo HTML
    fs.writeFileSync(
      path.join(outDir, 'cambio-sim-seguridad.html'),
      html
    );
    
    console.log('✅ HTML exportado exitosamente en out/cambio-sim-seguridad.html');
  } catch (error) {
    console.error('❌ Error al exportar HTML:', error);
  }
}

exportHTML();
