# Salón Alessia — Frontend

Aplicación web corporativa y de catálogo para **Salón Alessia**, desarrollada como un prototipo **100 % frontend** con React, TypeScript y Tailwind CSS a partir de un diseño de referencia en Figma.

> **Aviso de alcance:** Este proyecto es exclusivamente frontend. No incluye backend, base de datos, autenticación, pasarela de pagos ni sistema automatizado de reservas o disponibilidad. Las solicitudes de cita y consultas se preparan en el navegador y se redirigen a WhatsApp mediante enlaces codificados.

## Características principales

- **Layout compartido (`MainLayout`)**: Franja superior (`TopBar`), cabecera fija con navegación activa y menú móvil (`Header`) y pie de página (`Footer`) con datos de contacto y enlaces a redes sociales.
- **Catálogo filtrable (`ServicesPage`)**: Filtrado por categorías desde datos locales, visualización de duración y precios referenciales, consulta directa por WhatsApp por servicio y acordeón de preguntas frecuentes (`FaqAccordion`).
- **Flujo de reserva hacia WhatsApp (`ReservationPage`)**: Formulario con validación básica, panel lateral de resumen en vivo (`ReservationSummary`) y generación de URL `https://wa.me/...` con mensaje codificado (`encodeURIComponent`).
- **Páginas informativas y de contacto**: Presentación principal (`HomePage`), historia, misión, visión, valores y equipo (`NosotrosPage`), formulario de consulta y mapa embebido (`ContactPage`), además de vista `NotFoundPage` para rutas no encontradas.

## Stack tecnológico

- **React** + **TypeScript**
- **Vite**
- **React Router DOM**
- **Lucide React**
- **Tailwind CSS** (`index.css` y configuración de Tailwind)
- **Identidad visual**:
  - Tipografías: **Playfair Display** (títulos) e **Inter** / **Lato** (textos).
  - Paleta: `#F5EDE7` (crema), `#D8B9B0` (rosa empolvado), `#9B716D` (malva), `#342724` (marrón oscuro), `#C5A46D` (dorado suave) y `#FFFFFF` (blanco).

## Estructura de carpetas (`salon-alessia/frontend/src`)

```text
src/
├── components/
│   ├── layout/      # TopBar, Header, Footer y MainLayout
│   ├── sections/    # HeroSection, FeaturedServices, WhyChooseUs, ValuesGrid,
│   │                # TeamSection, ServiceFilters, ServiceCard, FaqAccordion,
│   │                # ReservationSummary y LocationMap
│   └── ui/          # Button, SectionHeading y Badge
├── data/            # services.ts, navigation.ts, valuesAndTeam.ts y faq.ts
├── pages/           # HomePage, NosotrosPage, ServicesPage,
│                    # ReservationPage, ContactPage y NotFoundPage
├── types/           # salon.ts (interfaces y tipos del dominio)
└── utils/           # whatsapp.ts (construcción de mensajes y enlaces wa.me)
```

## Requisitos previos e instalación

- **Node.js** y **npm** instalados.

Desde `salon-alessia/frontend`:

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Generar compilación de producción
npm run build
```

## Notas de mantenimiento

- **Servicios y precios referenciales**: Edita categorías y elementos en `src/data/services.ts`.
- **Preguntas frecuentes**: Actualiza el acordeón de `ServicesPage` en `src/data/faq.ts`.
- **Textos de marca, equipo y testimonios**: Modifica `src/data/valuesAndTeam.ts`, `src/data/navigation.ts` y el contenido de cada vista en `src/pages/`.
- **Integración con WhatsApp**: Ajusta la constante `SALON_WHATSAPP_NUMBER` y las plantillas de mensaje en `src/utils/whatsapp.ts` (sin número configurado, el enlace abre `https://wa.me/?text=...` para elegir destinatario).
- **Colores, fuentes y estilos base**: Revisa los tokens en la configuración de Tailwind (`tailwind.config.js` / `tailwind.config.ts`, según el archivo presente en el proyecto) y las reglas base en `src/index.css`.
- **Rutas relativas al mover páginas**: Si una página se organiza en subcarpeta propia (por ejemplo, `src/pages/ContactPage/ContactPage.tsx`), verifica que las rutas hacia `data/`, `utils/` y `components/` apunten al nivel correcto.