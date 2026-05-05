# Tu Reserva Trip - Sistema de Gestión de Ventas TRT

**Tecnologías:** Node.js, Express, MySQL, EJS, Tailwind CSS, JavaScript, Express-Session, Bcrypt

Sistema completo de gestión de ventas para agencia de viajes con control de usuarios, registro de ventas, y generación automática de códigos de reserva.

## 🏗️ Arquitectura del Sistema

### Backend (Node.js + Express + MySQL)
```
src/
├── app.js              # Servidor principal y configuración de rutas
├── config/
│   └── db.js          # Configuración de conexión a MySQL
├── controllers/
│   ├── trtController.js      # Lógica de negocio para vistas TRT
│   ├── usuarioController.js  # Lógica de negocio para usuarios
│   └── ventaController.js    # Lógica de negocio para APIs de ventas
├── models/
│   ├── usuarioModel.js      # Modelo de usuarios
│   └── ventaModelFixed.js   # Modelo de ventas
├── routes/
│   ├── trtRoutes.js         # Rutas para vistas y APIs TRT
│   └── usuarioRoutes.js     # Rutas de API para usuarios
└── middleware/
    ├── authMiddleware.js    # Middleware de autenticación
    └── methodOverride.js    # Soporte para PUT/DELETE
```

### Frontend (EJS + Tailwind CSS)
```
views/
├── trt-ventas.ejs       # Interfaz de gestión de ventas
├── trt-usuarios.ejs     # Interfaz de gestión de usuarios
└── partials/
    ├── header.ejs       # Encabezado común
    └── footer.ejs       # Pie de página común
```

## 🔧 Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **MySQL2** - Cliente MySQL para Node.js
- **Express-Session** - Manejo de sesiones
- **Bcrypt** - Encriptación de contraseñas
- **EJS** - Motor de plantillas

### Frontend
- **Tailwind CSS** - Framework de estilos
- **JavaScript** - Interactividad del lado del cliente
- **Font Awesome** - Iconos

### Base de Datos
- **MySQL** - Sistema de gestión de base de datos relacional
- **phpMyAdmin** - Interfaz de administración

## 🔌 APIs REST

El sistema incluye APIs RESTful para operaciones CRUD en usuarios y ventas.

### APIs de Usuarios (`/api/usuarios`)
- `POST /api/login` - Autenticación de usuarios
- `POST /api/usuarios` - Crear usuario (admin)
- `GET /api/usuarios` - Listar usuarios (admin)
- `GET /api/usuarios/:id` - Obtener usuario por ID (admin)
- `PUT /api/usuarios/:id` - Actualizar usuario (admin)
- `DELETE /api/usuarios/:id` - Eliminar usuario (admin)
- `GET /api/usuarios/email/:email` - Obtener usuario por email

### APIs de Ventas (`/trt/api/ventas`)
- `GET /trt/api/ventas` - Listar ventas (autenticado)
- `GET /trt/api/ventas/:id` - Obtener venta por ID (autenticado)
- `POST /trt/api/ventas` - Crear venta (autenticado)
- `PUT /trt/api/ventas/:id` - Actualizar venta (admin)
- `DELETE /trt/api/ventas/:id` - Eliminar venta (admin)

**Características**: Respuestas JSON, autenticación requerida, validación de datos.

## 📊 Módulos Principales

### Gestión de Ventas
- Registro de nuevas ventas
- Cálculo automático de comisiones (30%)
- Historial de ventas con filtros
- Búsqueda por código de reserva

### Gestión de Usuarios
- Autenticación de usuarios
- Roles: Administrador y Vendedor
- Perfiles de usuario

## 🗄️ Estructura de Base de Datos

### Tabla: venta
```sql
CREATE TABLE venta (
    id_venta INT AUTO_INCREMENT PRIMARY KEY,
    sale_date DATE NOT NULL,
    register_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reservation_code VARCHAR(50) NOT NULL UNIQUE,
    client_name VARCHAR(100) NOT NULL,
    sale_amount DECIMAL(10,2) NOT NULL,
    commission DECIMAL(10,2) NOT NULL,
    advisor_id INT NOT NULL,
    advisor_name VARCHAR(100) NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (advisor_id) REFERENCES usuario(id_usuario) ON DELETE CASCADE
);
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (v14 o superior)
- MySQL Server
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd tu-reserva-trip
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar base de datos**
   - Crear base de datos `tu_reserva_trip`
   - Ejecutar el script `database/setup.sql`
   - Ejecutar `database/setup_ventas.sql` para el módulo de ventas
   - Configurar credenciales en `src/config/db.js`

4. **Iniciar el servidor**
   ```bash
   npm run dev    # Modo desarrollo con recarga automática
   ```

5. **Acceder al sistema**
   - URL: http://localhost:3000
   - APIs disponibles en: http://localhost:3000/api/* y http://localhost:3000/trt/api/*
   - Usuario por defecto: admin@example.com / admin123

## 📝 Características Técnicas

### Seguridad
- Autenticación con sesiones
- Protección de rutas y APIs
- Encriptación de contraseñas con bcrypt
- Validación de entrada en APIs y formularios

### Rendimiento
- Conexiones persistentes a MySQL
- Consultas optimizadas en modelos y APIs
- Caché de sesiones
- Arquitectura RESTful para escalabilidad

### Usabilidad
- Interfaz intuitiva
- Retroalimentación visual
- Diseño responsivo

