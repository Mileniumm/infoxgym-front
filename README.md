# In Fox Gym · Sitio web

Sitio web de **In Fox Gym**, un gimnasio, con una página pública para los socios y un panel de administración para gestionar los horarios de las clases.

La API está en [infoxgym-back](https://github.com/Mileniumm/infoxgym-back).

## Qué tiene

### Página pública

- Portada con la propuesta del gimnasio y el llamado a inscribirse.
- Servicios: progresión, ejercicios, nutrición y cuidado.
- Horarios de las clases, que se cargan desde la API.
- Equipo de profes.
- Planes y precios: pase diario, pase libre y trimestral.
- Instalaciones y pie de página con la ubicación.
- Diseño responsive, con menú lateral en celulares.

### Panel de administración (`/admin`)

- Menú lateral para moverse entre secciones.
- **Horarios:** se elige un día y se pueden agregar, editar y eliminar clases. Los cambios se guardan en la base a través de la API.
- En desarrollo: tarifas y galería.

## Tecnologías

- [Next.js](https://nextjs.org/) 16 con App Router
- React 19 y TypeScript
- Tailwind CSS 4
- Componentes de [shadcn/ui](https://ui.shadcn.com/) (sobre Radix UI), carrusel con Embla e íconos de Lucide

## Estructura

```
app/
├── page.tsx                 página pública
└── admin/                   panel de administración
    └── horarios/            ABM de horarios
components/
├── home/                    secciones de la página pública
├── layout/                  navbar y footer
├── admin/                   menú lateral del panel
└── ui/                      componentes de shadcn/ui
```

## Cómo correrlo

```bash
npm install
npm run dev
```

Se abre en `http://localhost:3000`. Para que se vean los horarios y funcione el panel, la API tiene que estar corriendo en `http://localhost:3001` (ver [infoxgym-back](https://github.com/Mileniumm/infoxgym-back)).
