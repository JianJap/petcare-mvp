# PetCare MVP — Sistema Web para Servicios de Mascotas

Implementación Frontend del **MVP funcional de PetCare** desarrollada con **React 19 + Vite + Vitest + Testing Library**, coherente con la guía de estilos (UI Kit WCAG 2.1 AA), wireframes, User Flow y prototipo de **Figma** de la Actividad 2, y con las historias de usuario (`HU-01`, `HU-02`, `HU-03`) y requisitos (`RF-01` a `RF-10`, `RNF-01` a `RNF-06`) definidos en la Actividad 1.

## Enlaces del Proyecto

- **Despliegue Funcional (GitHub Pages):** https://jianjap.github.io/petcare-mvp/
- **Repositorio Público (GitHub):** https://github.com/JianJap/petcare-mvp
- **Prototipo Interactivo (Figma Make):** https://www.figma.com/make/XBYzvSaqQxpUaX4WCKddGE
- **Diseño de Alta Fidelidad (Figma Design):** https://www.figma.com/design/pftCPjBPuKr8wjQYDPXPXq?node-id=1-3
- **User Flow y Customer Journey Map (FigJam):** https://www.figma.com/board/nLqdgtiIN3ksINj5mHqiAg

## Funcionalidades Implementadas

- **Catálogo Público y Búsqueda Filtrada (`HU-01` / `RF-01`):** Filtros combinables por texto, categoría (`Peluquería`, `Veterinaria`, `Paseo`, `Guardería`), zona de Bogotá y modalidad (`A domicilio` / `En local`), con tarifas transparentes en COP y estado vacío controlado.
- **Reserva en 1 Paso y Comprobante Digital (`HU-02` / `RF-02` a `RF-06`, `RF-09`):** Calendario interactivo, selector de franjas horarias con bloqueo automático, simulador de colisión concurrente (`RF-05`), validación de formulario sin registro obligatorio, generación de comprobante digital (`PC-2026-XXXX`), persistencia en `localStorage` y autogestión de cancelación (`>= 2h`).
- **Acceso y Registro Diferenciado (`RF-07`):** Módulos de inicio de sesión y registro rápido para Tutores y Prestadores.
- **Panel Principal "Mi Agenda" y Gestión CRUD (`HU-03` / `RF-07`, `RF-08`):** Bandeja cronológica con confirmación en 1 clic (`Confirmar Turno`), finalización de servicio, administración de catálogo y bloqueo/habilitación de franjas horarias.
- **Reportes Operativos:** Indicadores dinámicos calculados desde las reservas almacenadas y métricas de validación UX.

## Estructura de Carpetas

```text
petcare-mvp-web/
├── .github/workflows/deploy.yml   # Despliegue automatizado en GitHub Pages tras pasar pruebas
├── index.html                     # Documento raíz + fuentes Plus Jakarta Sans, Inter y JetBrains Mono
├── package.json                   # Dependencias React, Vite, Vitest y Testing Library
├── vite.config.js                 # Configuración de Vite y cobertura Vitest (v8)
└── src/
    ├── App.jsx                    # Orquestador de vistas, estado persistente y simulación móvil 360px
    ├── main.jsx                   # Punto de montaje React
    ├── components/                # Módulos UI desacoplados por pantalla/responsabilidad
    │   ├── AgendaDashboard.jsx
    │   ├── AuthView.jsx
    │   ├── BookingView.jsx
    │   ├── CatalogView.jsx
    │   ├── Navbar.jsx
    │   ├── ReportsView.jsx
    │   └── StatusBadge.jsx
    ├── data/
    │   └── mockData.js            # Datos semilla coherentes con el prototipo de Figma
    ├── styles/
    │   ├── tokens.css             # Tokens cromáticos, tipográficos y de accesibilidad (WCAG AA)
    │   └── global.css             # Maquetación responsive Mobile-First (360px - 1920px)
    ├── utils/
    │   ├── bookingUtils.js        # Lógica pura de filtrado, validación, códigos y KPIs
    │   └── storageUtils.js        # Persistencia segura en localStorage
    └── tests/
        ├── setup.js
        ├── unit/                  # Pruebas unitarias de utilidades
        ├── components/            # Pruebas de componentes UI
        └── integration/           # Prueba E2E de integración del flujo completo del MVP
```

## Scripts Disponibles

```bash
npm install           # Instalar dependencias
npm run dev           # Servidor de desarrollo local
npm test              # Ejecutar pruebas unitarias, de componentes e integración
npm run test:coverage # Ejecutar pruebas y generar reporte HTML en coverage/
npm run build         # Compilar artefacto de producción en dist/
```

## Autor

- **Andrés Darío Rodríguez Dacuara** — Corporación Universitaria Iberoamericana
