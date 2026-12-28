# In Fox Gym · Sitio web

[![CI](https://github.com/Mileniumm/infoxgym-front/actions/workflows/ci.yml/badge.svg)](https://github.com/Mileniumm/infoxgym-front/actions/workflows/ci.yml)

Sitio web de **In Fox Gym**, un gimnasio, con una página pública para los socios y un panel de administración para gestionar los horarios de las clases.

La API está en [infoxgym-back](https://github.com/Mileniumm/infoxgym-back).

![Portada del sitio de In Fox Gym](docs/capturas/inicio.jpg)

| Horarios en el sitio | Panel de administración |
| --- | --- |
| ![Tabla de clases por día y hora](docs/capturas/horarios.png) | ![Edición de una clase en el panel](docs/capturas/panel.png) |

Las clases y los nombres de las capturas son de prueba.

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

- Inicio de sesión contra la API. Sin sesión, el panel lleva al login.
- **Horarios:** se elige un día y se pueden agregar, editar y eliminar clases.
- Mensajes claros si faltan datos, si la sesión venció o si la API no responde.
- En desarrollo: tarifas y galería.

## Tecnologías

- [Next.js](https://nextjs.org/) 16 con App Router
- React 19 y TypeScript
- Tailwind CSS 4
- Componentes de [shadcn/ui](https://ui.shadcn.com/) (sobre Radix UI), carrusel con Embla e íconos de Lucide

## Estructura

```
api/                         pedidos a la API: cliente, horarios y login
hooks/                       useSchedules (datos y acciones) y useSession
lib/                         sesión y armado de la tabla de horarios
types/                       tipos compartidos
app/
├── page.tsx                 página pública
└── admin/                   login y panel
    └── horarios/            ABM de horarios
components/
├── home/                    secciones de la página pública
├── layout/                  navbar y footer
├── admin/                   piezas del panel
└── ui/                      componentes de shadcn/ui
```

## Decisiones técnicas

- **Cada archivo tiene una tarea.** `api/` habla con el servidor, el hook maneja el estado y los componentes solo muestran. La página de horarios une las tres partes.
- **Un solo lugar para los pedidos.** `api/client.ts` agrega la sesión y convierte cualquier falla en un mensaje que se puede mostrar.
- **La misma fila sirve para agregar y para editar,** así las dos se comportan igual.
- **La tabla pública sale de los datos.** Las filas son las horas en las que hay clases, así una de las 18:30 también aparece.
- **La seguridad está en la API.** El panel oculta pantallas, pero quien rechaza un cambio sin permiso es el servidor.

## Cómo correrlo

```bash
npm install
npm run dev
```

Se abre en `http://localhost:3000`. Necesita la API corriendo (ver [infoxgym-back](https://github.com/Mileniumm/infoxgym-back)). Si no está en `http://localhost:3001`, copiá `.env.example` como `.env.local` y cambiá la dirección.

```bash
npm test         # tests
npm run lint     # revisión del código
```
