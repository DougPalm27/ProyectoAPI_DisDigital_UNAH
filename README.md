
# API Movies - Diseño Digital

API REST desarrollada con Node.js y Express para la gestión de películas, géneros y directores.

# Descripción

Este proyecto consiste en una API que permite realizar operaciones CRUD sobre:

* Películas (`movies`)
* Géneros (`genres`)
* Directores (`directors`)

Incluye autenticación mediante JWT y relaciones entre entidades usando tablas intermedias.

# Arquitectura

El proyecto sigue una arquitectura por capas:

* Routes → Definición de endpoints
* Controllers → Manejo de requests y responses
* Services → Lógica de negocio y acceso a base de datos
* Schemas → Validación de datos con Zod


# Manejo de errores (IMPORTANTE)

Siguiendo buenas prácticas:

* Los services NO contienen try/catch
* Los controllers manejan todos los errores

Esto permite una mejor separación de responsabilidades.

# Autenticación

Se utiliza JWT para proteger las rutas.

Para acceder a los endpoints:

```http
Authorization: Bearer TOKEN
```

# Base de Datos

Se utiliza MySQL con las siguientes tablas principales:

* movies
* genres
* directors

Relaciones:

* movie_genres
* movie_directors

# Instalación

## 1. Clonar el repositorio

```bash
git clone https://github.com/DougPalm27/ProyectoAPI_DisDigital_UNAH.git
cd api-movies
```



## 2. Instalar dependencias

```bash
npm install
```



## 3. Configurar variables de entorno

Crear archivo `.env`:

```env
DB_HOST=localhost
DB_USER=unah
DB_PASSWORD=unah2026
DB_NAME=db_movies_unah
DB_PORT=3308
PORT=4321

JWT_SECRET_KEY=tu_clave_secreta
```



## 4. Levantar base de datos con Docker

```bash
docker run --name movies_unah \
-e MYSQL_ROOT_PASSWORD=root \
-e MYSQL_DATABASE=db_movies_unah \
-p 3308:3306 -d mysql:8.0
```



## 5. Ejecutar el servidor

```bash
npm run dev
```



# Endpoints principales

## Auth

* POST /auth/login



## Movies

* GET /movies
* GET /movies/:id
* POST /movies
* PUT /movies/:id
* DELETE /movies/:id



## Genres

* GET /genres
* GET /genres/:id
* POST /genres
* PUT /genres/:id
* DELETE /genres/:id



## Directors

* GET /directors
* GET /directors/:id
* POST /directors
* PUT /directors/:id
* DELETE /directors/:id



# Validaciones

Se utilizan esquemas con Zod para validar:

* Tipos de datos
* Campos obligatorios
* Formatos (URLs, strings, etc.)



# Relaciones

Las películas se relacionan con:

* Directores (N:N)
* Géneros (N:N)

Mediante tablas intermedias:

* movie_directors
* movie_genres



# Autor

Proyecto desarrollado por:
Douglas Palma



# Notas

* Todas las rutas están protegidas con JWT
* Se evita duplicidad de datos en la base de datos
