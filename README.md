<h1 align="center">
📦 Product API
</h1>

<p align="center">
API REST desarrollada con Node.js, Express y MongoDB para la gestión de productos y almacenamiento de imágenes en Cloudinary.
</p>

---

# 📖 Descripción

Product API es un proyecto desarrollado para profundizar en el desarrollo backend utilizando Express y MongoDB.

La aplicación permite gestionar un catálogo de productos mediante operaciones CRUD completas, incluyendo la subida de múltiples imágenes a Cloudinary y protección de rutas privadas.

Este proyecto forma parte de mi formación como Full Stack Developer y me ha permitido trabajar con tecnologías utilizadas habitualmente en aplicaciones reales.

---

# 🚀 Funcionalidades

## Productos

- Crear productos.
- Obtener todos los productos.
- Obtener un producto por ID.
- Actualizar productos.
- Eliminar productos.
- Subir varias imágenes a Cloudinary.
- Eliminar automáticamente las imágenes de Cloudinary al borrar un producto.

---


## Seguridad

- Middleware para formatear el nombre de los documentos

---

# ☁️ Gestión de imágenes

Las imágenes se almacenan utilizando Cloudinary.

El proyecto permite:

✅ Subir varias imágenes.

✅ Guardar las URLs en MongoDB.

✅ Eliminar las imágenes de Cloudinary cuando un producto desaparece.

---

# 🛠️ Tecnologías

## Backend

- Node.js
- Express.js

## Base de datos

- MongoDB Atlas
- Mongoose

## Almacenamiento

- Cloudinary
- Multer

## Herramientas

- Postman
- GitHub

---

# 📁 Arquitectura

```text
src
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── utils/
└── app.js
```

---

# ⚙️ Instalación

Clonar repositorio

```bash
git clone https://github.com/juancamilo99-prog/Product-API.git
```

Instalar dependencias

```bash
npm install
```

Crear archivo `.env`

```env
PORT=
MONGODB_URI=
JWT_SECRET=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Ejecutar

```bash
npm run dev
```

---


# 📡 Endpoints principales

## Usuarios

```http
POST /users/register
POST /users/login
```

## Productos

```http
GET /products
GET /products/:id
POST /products
PUT /products/:id
DELETE /products/:id
```

(Modifica las rutas si tus endpoints tienen otro prefijo.)

---

# 🧪 Pruebas

Todos los endpoints han sido probados utilizando Postman.

Entre las pruebas realizadas:

- CRUD completo de productos.
- Subida de varias imágenes.
- Eliminación de imágenes en Cloudinary.

---

# 📚 Lo que aprendí

Durante este proyecto he profundizado en:

- Arquitectura de APIs REST.
- Organización por controladores y rutas.
- MongoDB Atlas.
- Modelado con Mongoose.
- Middleware.
- Cloudinary.
- Gestión de múltiples imágenes.
- Variables de entorno.
- Pruebas con Postman.

---

# 👨‍💻 Autor

**Juan Camilo Montero**

🌐 Portfolio

https://portfolio-astro-tailwind.vercel.app/

💼 LinkedIn

https://www.linkedin.com/in/juancamilomontero/


📂 GitHub

https://github.com/juancamilo99-prog

---

# 🚀 Building in Public

Este proyecto forma parte de mi proceso de aprendizaje como desarrollador.

Mi objetivo no es únicamente crear APIs funcionales, sino entender cómo se construyen aplicaciones backend modernas y seguir mejorando proyecto tras proyecto.

Todo feedback es bienvenido.
