[![Portada: una maqueta facetada del proyecto](docs/cover.jpg)](https://main.dvp96gnnlun1.amplifyapp.com/proyectos/fruta-tienda.html)

# Fruta Tienda

[![tests](https://github.com/FilosofoCaucano/fruta-tienda/actions/workflows/tests.yml/badge.svg)](https://github.com/FilosofoCaucano/fruta-tienda/actions/workflows/tests.yml)

> **English:** Fruit shop inventory app. Spring Boot REST API with MySQL, and an Angular frontend to list, add, edit and delete fruits, with stock and discounts. The page speaks Spanish, English and Portuguese.
>
> **Português:** Aplicativo de estoque para uma loja de frutas. API REST com Spring Boot e MySQL, e uma página em Angular para listar, adicionar, editar e excluir frutas, com estoque e descontos. A página fala espanhol, inglês e português.

**[La historia del proyecto, con imágenes](https://main.dvp96gnnlun1.amplifyapp.com/proyectos/fruta-tienda.html)**

Aplicación para administrar una tienda de frutas: agrega, edita y elimina frutas, aplica descuentos y avisa cuando queda poco inventario. Funciona en español, inglés y portugués.

![La tienda con el inventario y el formulario para agregar frutas](docs/app.jpg)

## Tecnologías

- **Backend:** Java 17, Spring Boot 3.5, Spring Data JPA y MySQL
- **Frontend:** Angular 20 y TypeScript

## Pruébala sin instalar MySQL

Necesitas Java 17 o superior y Node.js. Los comandos son para PowerShell, desde la raíz del repositorio. El modo `demo` usa una base de datos en memoria con seis frutas de muestra.

```powershell
cd backend/backend
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=demo"
```

Y en otra terminal:

```powershell
cd frontend
npm install
npm start
```

La aplicación abre en <http://localhost:4200>.

## Con MySQL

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

El frontend se enciende igual que en el modo `demo`.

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
