# Notes App - Aplicación Full Stack de Notas

Aplicación web para crear, editar, archivar y categorizar notas, desarrollada con NestJS y React.

## Tecnologías

### Backend
- **Node.js**: v20.19.6
- **NestJS**: v10.x
- **TypeScript**: v5.x
- **TypeORM**: v0.3.x
- **SQL Server**: 2022

### Frontend
- **Node.js**: v20.19.6
- **React**: v18.2.0
- **Vite**: v5.1.0
- **TypeScript**: v5.x
- **TailwindCSS**: v3.x
- **React Query**: v5.x
- **Axios**: v1.x

## Requisitos Previos

- Node.js v20.x o superior
- npm v10.x o superior
- SQL Server 2022 (Developer Edition o superior)
- SQL Server Management Studio 22
- Git

## Configuración

### 1. Clonar el repositorio
```bash
git clone <URL_DEL_REPOSITORIO>
cd notes-app
```

### 2. Configurar SQL Server

Ejecutar en SSMS:
```sql
CREATE DATABASE NotesAppDB;
GO

CREATE LOGIN notesapp_user WITH PASSWORD = 'NotesApp2024!';
GO

USE NotesAppDB;
GO

CREATE USER notesapp_user FOR LOGIN notesapp_user;
GO

ALTER ROLE db_owner ADD MEMBER notesapp_user;
GO
```

**Importante**: Habilitar SQL Server Authentication:
1. Clic derecho en el servidor → Properties → Security
2. Seleccionar "SQL Server and Windows Authentication mode"
3. Reiniciar SQL Server

### 3. Variables de Entorno

**backend/.env**
```env
DB_TYPE=mssql
DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=notesapp_user
DB_PASSWORD=NotesApp2024!
DB_DATABASE=NotesAppDB
DB_ENCRYPT=false
DB_TRUST_SERVER_CERTIFICATE=true
PORT=3000
```

**frontend/.env**
```env
VITE_API_URL=http://localhost:3000
```

## Ejecución

### Windows

**Opción 1: Git Bash (Recomendado)**
```bash
# Instalar Git para Windows desde: https://git-scm.com/
# Abrir Git Bash
chmod +x start.sh
./start.sh
```

**Opción 2: Manual (PowerShell o CMD)**

Terminal 1 - Backend:
```powershell
cd backend
npm install
npm run start:dev
```

Terminal 2 - Frontend:
```powershell
cd frontend
npm install
npm run dev
```

### Linux/macOS

**Inicio Automático:**
```bash
chmod +x start.sh
./start.sh
```

**Detener:**

### Windows

**Opción 1: Script PowerShell (Recomendado)**
```powershell
.\stop.ps1
```

**Opción 2: Script Batch**
```cmd
stop.bat
```

**Opción 3: Manual - Matar por puerto**
```powershell
# Matar backend (puerto 3000)
$pid = Get-NetTCPConnection -LocalPort 3000 | Select-Object -ExpandProperty OwningProcess
Stop-Process -Id $pid -Force

# Matar frontend (puerto 5173)
$pid = Get-NetTCPConnection -LocalPort 5173 | Select-Object -ExpandProperty OwningProcess
Stop-Process -Id $pid -Force
```

**Opción 4: Task Manager**
1. Presionar `Ctrl + Shift + Esc`
2. Buscar procesos "Node.js"
3. Finalizar tarea

### Linux/macOS

**Opción 1: Script bash**
```bash
./stop.sh
```

**Opción 2: Si usaste start.sh, presionar `Ctrl+C` en la terminal**

**Opción 3: Manual**
```bash
# Matar por puerto
lsof -ti:3000 | xargs kill -9
lsof -ti:5173 | xargs kill -9

# O matar todos los procesos node
pkill -f node
```

### Acceso
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Funcionalidades

### Fase 1 ✅
- Crear, editar y eliminar notas
- Archivar/desarchivar notas
- Listar notas activas
- Listar notas archivadas
- Persistencia en SQL Server

### Fase 2 ✅
- Crear y eliminar categorías con colores
- Asignar múltiples categorías a notas
- Filtrar notas por categoría
- Visualización con badges de colores

## Arquitectura

### Backend
```
backend/src/
├── notes/
│   ├── entities/note.entity.ts       # Entidad TypeORM
│   ├── dto/                           # Data Transfer Objects
│   ├── notes.controller.ts           # Controlador (Capa API)
│   ├── notes.service.ts              # Servicio (Lógica de negocio)
│   └── notes.module.ts               # Módulo NestJS
├── categories/
│   ├── entities/category.entity.ts
│   ├── dto/
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   └── categories.module.ts
└── app.module.ts                     # Módulo principal
```

### Frontend
```
frontend/src/
├── components/
│   ├── layout/                       # Header, Layout
│   ├── notes/                        # NoteCard, NoteForm, NotesList
│   └── categories/                   # CategoryBadge, CategoryFilter
├── pages/                            # ActiveNotesPage, ArchivedNotesPage
├── hooks/                            # useNotes, useCategories
├── services/                         # API client (Axios)
└── types/                            # TypeScript interfaces
```

## API Endpoints

### Notas
- `GET /notes?archived=false` - Listar notas activas
- `GET /notes?archived=true` - Listar notas archivadas
- `GET /notes?categoryId=<id>` - Filtrar por categoría
- `POST /notes` - Crear nota
- `PATCH /notes/:id` - Actualizar nota
- `DELETE /notes/:id` - Eliminar nota
- `PATCH /notes/:id/archive` - Archivar nota
- `PATCH /notes/:id/unarchive` - Desarchivar nota

### Categorías
- `GET /categories` - Listar categorías
- `POST /categories` - Crear categoría
- `DELETE /categories/:id` - Eliminar categoría

## Esquema de Base de Datos
```sql
-- Tabla de notas
notes (
  id: uniqueidentifier PK,
  title: nvarchar(255),
  content: nvarchar(max),
  archived: bit,
  createdAt: datetime2,
  updatedAt: datetime2
)

-- Tabla de categorías
categories (
  id: uniqueidentifier PK,
  name: nvarchar(100) UNIQUE,
  color: nvarchar(7)
)

-- Tabla de relación muchos a muchos
note_categories (
  note_id: uniqueidentifier FK,
  category_id: uniqueidentifier FK,
  PRIMARY KEY (note_id, category_id)
)
```

## Comandos Útiles

### Linux/macOS/Git Bash
```bash
# Limpiar y reinstalar dependencias
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install

# Build para producción
cd backend && npm run build
cd frontend && npm run build
```

### Windows (PowerShell)
```powershell
# Limpiar dependencias
Remove-Item -Recurse -Force backend\node_modules
Remove-Item -Recurse -Force frontend\node_modules

# Reinstalar
cd backend; npm install; cd ..
cd frontend; npm install; cd ..

# Build para producción
cd backend; npm run build; cd ..
cd frontend; npm run build; cd ..
```

### Windows (CMD)
```cmd
REM Limpiar dependencias
rmdir /s /q backend\node_modules
rmdir /s /q frontend\node_modules

REM Reinstalar
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

## Solución de Problemas

### Error: Cannot connect to database
- Verificar que SQL Server esté corriendo
- Verificar credenciales en `backend/.env`
- Verificar que TCP/IP esté habilitado en SQL Server Configuration Manager
- Habilitar "SQL Server and Windows Authentication mode"

### Error: Port already in use

**Windows (PowerShell):**
```powershell
# Ver qué proceso usa el puerto 3000
netstat -ano | findstr :3000

# Matar el proceso (reemplaza  con el número que aparece)
taskkill /PID  /F
```

**Linux/macOS:**
```bash
# Matar proceso en puerto 3000
lsof -ti:3000 | xargs kill -9

# Matar proceso en puerto 5173
lsof -ti:5173 | xargs kill -9
```

### Error: EPERM operation not permitted

**Causa**: OneDrive, antivirus u otros programas están bloqueando archivos.

**Solución**:
1. Cerrar OneDrive temporalmente
2. Ejecutar PowerShell como Administrador
3. Mover el proyecto fuera de carpetas sincronizadas (OneDrive, Dropbox, etc.)

### Error: Module not found

**Limpiar e instalar desde cero:**

**Windows:**
```powershell
# Backend
cd backend
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm cache clean --force
npm install

# Frontend
cd ..\frontend
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm cache clean --force
npm install
```

**Linux/macOS:**
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Frontend
cd ../frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## Notas de Desarrollo

- TypeORM usa `synchronize: true` en desarrollo (crea tablas automáticamente)
- Para producción, usar migraciones de TypeORM
- Los UUIDs se convierten a minúsculas para compatibilidad

## Autor

Desarrollado como proyecto de evaluación técnica para Ensolvers.

**Fecha**: Diciembre 2025

## Licencia

Este proyecto fue desarrollado con fines educativos y de evaluación.