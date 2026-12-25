[![Portada: una maqueta facetada del proyecto](docs/cover.jpg)](https://main.dvp96gnnlun1.amplifyapp.com/proyectos/fruta-tienda.html)

# Fruta Tienda

[![tests](https://github.com/FilosofoCaucano/fruta-tienda/actions/workflows/tests.yml/badge.svg)](https://github.com/FilosofoCaucano/fruta-tienda/actions/workflows/tests.yml)

> **English:** Fruit shop inventory app. Spring Boot REST API with MySQL, and an Angular frontend to list, add, edit and delete fruits, with stock and discounts.

**[La historia del proyecto, con imágenes](https://main.dvp96gnnlun1.amplifyapp.com/proyectos/fruta-tienda.html)**

Aplicación para administrar una tienda de frutas: listar, agregar, editar y eliminar frutas, con inventario y descuentos.

## Tecnologías

- **Backend:** Java 17, Spring Boot 3.5, Spring Data JPA y MySQL
- **Frontend:** Angular 20 y TypeScript

## Cómo ejecutarlo

Necesitas Java 17 o superior, Node.js y MySQL. Los comandos son para PowerShell, desde la raíz del repositorio.

### 1. Base de datos

En MySQL:

```sql
CREATE DATABASE tienda_db;
```

Las tablas se crean solas al arrancar el backend.

### 2. Backend

| Variable | Obligatoria | Descripción |
|---|---|---|
| `DB_PASSWORD` | Sí | Contraseña de MySQL |
| `DB_USER` | No | Usuario de MySQL (por defecto, `root`) |

```powershell
cd backend/backend
$env:DB_PASSWORD = "tu_contraseña"
.\mvnw.cmd spring-boot:run
```

Si falta `DB_PASSWORD` o es incorrecta, MySQL responde `Access denied`.

### 3. Frontend

En otra terminal:

```powershell
cd frontend
npm install
npm start
```

La aplicación abre en <http://localhost:4200>.

## Pruebas

```powershell
cd backend/backend; .\mvnw.cmd test        # usa una base de datos en memoria, sin MySQL
cd frontend; npx ng test --watch=false
```

## API

| Método | Ruta | Acción |
|---|---|---|
| `GET` | `/api/frutas` | Listar frutas |
| `POST` | `/api/frutas` | Agregar una fruta |
| `PUT` | `/api/frutas/{id}` | Editar una fruta |
| `DELETE` | `/api/frutas/{id}` | Eliminar una fruta |
