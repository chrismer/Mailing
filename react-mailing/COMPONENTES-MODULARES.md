# Componentes Modulares para Salesforce

Esta estructura permite crear componentes individuales que se pueden usar en Salesforce sin conflictos de estilos.

## Estructura de Carpetas

```
emails/
├── templates/                 # Templates completos
│   └── mora/
│       └── cambio-sim-seguridad.tsx
├── cross-hero/               # Componentes Hero modulares
│   └── seguridad/
│       ├── hero-seguridad.tsx
│       └── index.ts
└── index.ts                  # Exportaciones principales
```

## Componentes Disponibles

### HeroSeguridad

Componente modular para hero de seguridad con imagen de fondo.

**Props:**
- `texto?: string` - Texto principal del hero

**Características:**
- ✅ Responsive (600px → mobile adaptable)
- ✅ Prefijos CSS para evitar conflictos
- ✅ Dark mode compatible
- ✅ Tipografía exacta (Roboto 32px/40px → mobile 19.2px/24px)

**Uso individual:**
```tsx
import { HeroSeguridad } from './emails/cross-hero/seguridad/hero-seguridad';

<HeroSeguridad texto="Tu mensaje personalizado" />
```

## Estrategia Anti-Conflictos

### Prefijos CSS
Cada componente usa prefijos únicos:
- `.hero-seguridad-*` para componentes de hero de seguridad
- `.mora-*` para componentes de mora
- etc.

### Estilos Encapsulados
```css
/* ✅ Correcto - Con prefijo */
.hero-seguridad-container { ... }
.hero-seguridad-text { ... }

/* ❌ Incorrecto - Sin prefijo */
.container { ... }
.text { ... }
```

### Media Queries Específicas
```css
@media only screen and (max-width: 599px) {
  .hero-seguridad-text {
    font-size: 19.2px !important;
    line-height: 24px !important;
  }
}
```

## Dark Mode

### Estrategia de Color
Los componentes están preparados para modo oscuro:

```css
@media (prefers-color-scheme: dark) {
  .hero-seguridad-text {
    color: #ffffff; /* Mantener contraste en fondo oscuro */
  }
}
```

### Consideraciones para Dark Mode
1. **Texto en imágenes**: El texto blanco se mantiene para contraste
2. **Fondos**: Las imágenes de fondo se mantienen sin cambios
3. **Bordes**: Se pueden ajustar para mejor visibilidad

## Exportar para Salesforce

### Componente Individual
```bash
# Exportar solo el hero de seguridad
npm run export -- --component=hero-seguridad
```

### Template Completo
```bash
# Exportar template completo de mora
npm run export -- --template=mora/cambio-sim-seguridad
```

## Combinar Componentes

```tsx
// Ejemplo de template combinando componentes modulares
import { HeroSeguridad } from './cross-hero/seguridad';
import { CTAWhatsApp } from './cross-cta';
import { FooterRedes } from './cross-footer';

export default function MiTemplate() {
  return (
    <Container>
      <HeroSeguridad texto="Mi mensaje" />
      <CTAWhatsApp />
      <FooterRedes />
    </Container>
  );
}
```

## Ventajas de Esta Estructura

1. **Reutilización**: Cada componente se puede usar en múltiples templates
2. **Mantenimiento**: Cambios en un componente se reflejan en todos los templates
3. **Escalabilidad**: Fácil agregar nuevos componentes
4. **Salesforce Ready**: Cada componente genera HTML independiente
5. **Sin Conflictos**: Prefijos CSS evitan choques de estilos
