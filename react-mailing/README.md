# Plantilla de Email - Cambio de SIM Seguridad

Esta plantilla de correo electrónico está creada con React Email y es una réplica del diseño de Figma proporcionado.

## Instalación y Configuración

Las dependencias ya están instaladas. Para desarrollar:

```bash
npm run email
```

Esto abrirá el servidor de desarrollo en http://localhost:3000

## Estructura de la Plantilla

La plantilla incluye las siguientes secciones con especificaciones exactas:

1. **Header**: Logo de Personal (120px) con estructura de tabla original
2. **Subheader**: Telefonía móvil con icono y tipografía Roboto 14px
3. **Hero Banner**: 
   - Dimensiones: 600px × 224px (mobile: adaptable 135px)
   - Texto: 335px × 80px (mobile: 201px × 48px)
   - Tipografía: Roboto 32px/40px (mobile: 19.2px/24px)
4. **Bloque de Alerta**: 
   - Dimensiones: 536px × 108px (mobile: 328px × 80px)
   - Tipografía: Roboto 22px/30px peso 500 (mobile: 16px/24px)
5. **Contenido**: 
   - Título: Roboto 18px/26px peso 500 (mobile: 16px/24px)
   - Párrafo: Roboto 16px/24px peso 400 (mobile: 14px/22px)
6. **CTA**: Botón con icono WhatsApp 24×24px, Roboto 16px/24px
7. **Footer**: Redes sociales con iconos 40×40px

## Personalización

La plantilla acepta props para personalizar el número de teléfono:

```tsx
<CambioSimSeguridad numeroTelefono="11 1234-5678" />
```

## Comandos Disponibles

- `npm run email` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run export` - Exportar HTML para Salesforce

## Compatibilidad

La plantilla está optimizada para:
- Outlook (todas las versiones)
- Gmail
- Yahoo Mail
- Apple Mail
- Thunderbird

## Responsive Design

El diseño se adapta automáticamente a:
- Desktop (600px)
- Mobile (328px max-width)

## Exportar para Salesforce

Para obtener el HTML final:

```bash
npm run export
```

El archivo HTML resultante se encontrará en la carpeta `out/` y será compatible con Salesforce.
