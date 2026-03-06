# Aplicación Frontend - Prueba técnica

Aplicación web con **Next.js (App Router)**, **TypeScript**, **TailwindCSS** y **Supabase** (auth, base de datos y storage). Incluye autenticación, protección de rutas, dashboard y CRUD de proyectos con subida de imágenes.

## Stack

- **Next.js** 16 (App Router)
- **React** 19 + **TypeScript** (estricto, sin `any`)
- **TailwindCSS** 4
- **Supabase**: Auth, Database (PostgreSQL), Storage

## Requisitos previos

- Node.js 18+
- Cuenta en [Supabase](https://supabase.com)

## Instalación

1. Clonar el repositorio e instalar dependencias:

```bash
npm install
```

2. Configurar variables de entorno (Supabase):

   Ya existe el archivo `.env.local` en el proyecto. Solo tienes que abrirlo y **sustituir** los valores por los de tu proyecto en Supabase:

   - Entra en [Supabase](https://supabase.com), inicia sesión y abre tu proyecto (o crea uno nuevo).
   - En el menú izquierdo ve a **Project Settings** (icono de engranaje) → **API**.
   - Ahí verás:
     - **Project URL** → cópiala y pégala en `NEXT_PUBLIC_SUPABASE_URL=` (sustituye `https://tu-proyecto.supabase.co`).
     - **Project API keys** → la clave **anon** / **public** → cópiala y pégala en `NEXT_PUBLIC_SUPABASE_ANON_KEY=` (sustituye `tu_anon_key_publica`).
   - Guarda el archivo `.env.local`.

   Sin estos valores correctos, el login, el registro y los proyectos no funcionarán (la app no puede hablar con tu base de datos).

3. Crear la base de datos y el bucket en Supabase:

- En el **SQL Editor** de Supabase, ejecutar el contenido de `scripts/init.sql`.
- Si el bucket `project-images` no se crea por script, crearlo manualmente en **Storage** como bucket público.

## Cómo ejecutar el proyecto

- Desarrollo:

```bash
npm run dev
```

- Build y producción:

```bash
npm run build
npm start
```

Abrir [http://localhost:3000](http://localhost:3000).

## Estructura del proyecto

```
src/
  app/
    login/          # Página de login
    register/       # Página de registro
    dashboard/      # Área protegida
      page.tsx      # Dashboard (email, enlace a proyectos)
      projects/     # CRUD de proyectos
        page.tsx    # Listado
        new/        # Crear proyecto
        [id]/edit/  # Editar proyecto
    layout.tsx
    page.tsx        # Inicio (redirige a dashboard o login)
  components/       # Componentes reutilizables
  lib/
    supabase/       # Cliente browser, servidor y middleware
    projects.ts     # Operaciones CRUD de proyectos
    storage.ts      # Subida de imágenes a Supabase Storage
  types/            # Interfaces TypeScript
  middleware.ts     # Protección de rutas y refresh de sesión
scripts/
  init.sql          # Script SQL (tabla, RLS, storage)
```

## Funcionalidades

- **Auth**: Login y registro con email/contraseña (Supabase Auth), logout, manejo de errores y estados de carga.
- **Protección de rutas**: Middleware que redirige a `/login` si no hay sesión en `/dashboard/*`.
- **Dashboard**: Muestra el email del usuario, botón de cerrar sesión y navegación a Proyectos.
- **CRUD proyectos**: Crear, listar (solo los del usuario), editar y eliminar. Tabla con RLS `using (auth.uid() = user_id)`.
- **Imágenes**: Subida a bucket `project-images` en Supabase Storage; URL guardada en `image_url`; visualización con `next/image`.

## Notas

- No se incluyen credenciales reales; usar siempre `.env.local` y no subir ese archivo.
- El script `scripts/init.sql` crea la tabla `projects`, activa RLS y define policies; el bucket se puede crear por script o desde el dashboard de Supabase.
