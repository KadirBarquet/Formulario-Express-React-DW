# Sistema de Registro de Usuarios - Frontend + Backend

Aplicación full-stack completa para registro de usuarios con React (frontend) y Express + PostgreSQL (backend). Incluye validaciones dinámicas, interfaz moderna con animaciones y API REST funcional.

## Características principales

### Frontend (React)
- Formulario interactivo con validaciones en tiempo real
- Interfaz moderna con Bootstrap y animaciones CSS
- Página de confirmación personalizada
- Validaciones cliente (nombre, email, contraseña)
- Manejo de errores dinámicos con mensajes visuales
- Integración con backend mediante fetch API
- Animaciones suaves y efectos visuales

### Backend (Node.js + Express)
- API REST con endpoints CRUD
- Validaciones de servidor para seguridad
- Conexión a PostgreSQL con pool de conexiones
- Manejo de errores robusto
- CORS configurado para desarrollo
- Variables de entorno con .env
- Protección contra duplicados de email
- Respuestas JSON estructuradas

### Base de Datos (PostgreSQL)
- Tabla `usuarios` con estructura optimizada
- Validación de unicidad en correos
- Timestamps de registro automáticos
- Índices para búsquedas rápidas

## Estructura del proyecto

```
proyecto-usuarios/
│
├── formulario-react/                 # FRONTEND
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── App.js                   # Componentes React
│   │   ├── App.css                  # Estilos y animaciones
│   │   └── index.js                 # Punto de entrada
│   ├── package.json
│   └── .gitignore
│
├── formulario_backend/               # BACKEND
│   ├── src/ (o archivos en raíz)
│   │   ├── server.js                # Servidor Express
│   │   └── db.js                    # Configuración PostgreSQL
│   ├── .env                         # Variables de entorno
│   ├── .gitignore
│   ├── package.json
│   └── README.md
│
└── README.md                         # Este archivo (raíz del proyecto)
```

## Instalación y configuración

### Requisitos previos
- **Node.js 16+** 
- **PostgreSQL 12+**
- **npm** o **yarn**
- **Git** (opcional)

### Paso 1: Clonar o descargar el proyecto

```bash
# Si usas git
git clone <url-del-repositorio>

# O simplemente descarga y extrae
cd proyecto-usuarios
```

### Paso 2: Configurar el Backend

```bash
cd formulario_backend

# Instalar dependencias
npm install

# Crear archivo .env
echo "PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=usuarios_db
DB_USER=postgres
DB_PASSWORD=tu_password_aqui" > .env

# Ajusta los valores de acuerdo a tu configuración de PostgreSQL
```

### Paso 3: Configurar la Base de Datos

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Ejecutar dentro de psql:
CREATE DATABASE usuarios_db;

# Crear la tabla
\c usuarios_db

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(150) UNIQUE NOT NULL,
  contrasenia VARCHAR(255) NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  activo BOOLEAN DEFAULT true
);

# Ver la tabla creada
\d usuarios

# Salir de psql
\q
```

### Paso 4: Iniciar el Backend

```bash
# Desde dentro de la carpeta formulario_backend
npm start

# O en modo desarrollo (con recargas automáticas)
npm run dev  # (Si tienes nodemon instalado)
```

Deberías ver:
```
==============================================
Servidor corriendo en http://localhost:3000
==============================================
Conexión a PostgreSQL exitosa!
==============================================
```

### Paso 5: Configurar el Frontend

```bash
# En otra terminal, desde la raíz del proyecto
cd formulario-react

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm start
```

El frontend se abrirá automáticamente en `http://localhost:3000`.

## Variables de Entorno

### Backend (.env)
```env
# Servidor
PORT=3000

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=usuarios_db
DB_USER=postgres
DB_PASSWORD=tu_password_aqui

# Opcional
NODE_ENV=development
```

### Frontend
El frontend consume el backend de `http://localhost:3000` (configurado en App.js).

```javascript
const API_URL = 'http://localhost:3000';
```

Si necesitas cambiar la URL:
- Edita `formulario-react/src/App.js`
- Busca `const API_URL = 'http://localhost:3000';`
- Reemplaza con tu URL del servidor

## API REST Endpoints

### Crear usuario
```bash
POST /usuarios
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "correo": "juan@ejemplo.com",
  "contrasenia": "miContraseña123"
}

Respuesta (201):
{
  "mensaje": "Usuario registrado exitosamente",
  "usuario": {
    "id": 1,
    "nombre": "Juan Pérez",
    "correo": "juan@ejemplo.com",
    "contrasenia": "miContraseña123",
    "fecha_registro": "2024-01-15T10:30:00.000Z",
    "activo": true
  }
}
```

### Obtener todos los usuarios
```bash
GET /usuarios

Respuesta (200):
[
  {
    "id": 1,
    "nombre": "Juan Pérez",
    "correo": "juan@ejemplo.com",
    "contrasenia": "miContraseña123",
    "fecha_registro": "2024-01-15T10:30:00.000Z",
    "activo": true
  },
  ...
]
```

## Testing con Postman

### 1. Crear usuario
- **Método:** POST
- **URL:** `http://localhost:3000/usuarios`
- **Body (JSON):**
```json
{
  "nombre": "Test User",
  "correo": "test@example.com",
  "contrasenia": "password123"
}
```

### 2. Listar usuarios
- **Método:** GET
- **URL:** `http://localhost:3000/usuarios`

### 3. Verificar conexión
- **Método:** GET
- **URL:** `http://localhost:3000/`

## Características de la Interfaz

### Validaciones en Tiempo Real
- Nombre: mínimo 2 caracteres
- Email: formato válido
- Contraseña: mínimo 8 caracteres

### Animaciones
- Entrada suave de elementos
- Validación con animaciones de escala
- Errores con efecto shake
- Transiciones de página fluidas
- Botones interactivos con efectos hover

### Página de Confirmación
- Icono animado de éxito
- Resumen de datos ingresados
- Opción para volver al formulario

## Seguridad

- Validaciones en cliente (UX)
- Validaciones en servidor (seguridad)
- CORS habilitado solo para desarrollo
- Protección contra correos duplicados
- Manejo seguro de errores sin exponer detalles

## Solución de problemas

### "Error: Cannot find module 'express'"
```bash
npm install
```

### "Error: ECONNREFUSED - No se puede conectar a PostgreSQL"
- Verifica que PostgreSQL esté corriendo
- Comprueba las credenciales en `.env`
- En Windows, revisa que el servicio PostgreSQL esté activo

### "Error: database usuarios_db does not exist"
```sql
CREATE DATABASE usuarios_db;
```

### "Error: CORS policy"
- El backend debe tener CORS habilitado (ya está en el código)
- Verifica que el frontend haga requests a `http://localhost:3000`

### "Error: correo ya registrado"
- Es una validación intencional
- Usa un correo diferente para registrar otro usuario
- O elimina el usuario de la BD primero

### Puerto 3000 ya en uso
```bash
# Cambiar PORT en .env del backend
PORT=3001

# O terminar el proceso en el puerto 3000 (Linux/Mac)
lsof -i :3000
kill -9 <PID>
```

## Comandos útiles

### Backend
```bash
# Iniciar servidor
npm start

# Desarrollo con nodemon (si está instalado)
npm run dev

# Ver todos los usuarios desde la terminal
npm run seed  # (si existe este script)
```

### Frontend
```bash
# Iniciar servidor de desarrollo
npm start

# Build para producción
npm run build

# Ejecutar tests
npm test
```

### PostgreSQL
```bash
# Conectarse a la BD
psql -U postgres -d usuarios_db

# Ver tabla de usuarios
SELECT * FROM usuarios;

# Ver estructura de la tabla
\d usuarios

# Eliminar usuario
DELETE FROM usuarios WHERE id = 1;

# Actualizar usuario
UPDATE usuarios SET nombre = 'Nuevo Nombre' WHERE id = 1;
```

## Deployment (Próximas versiones)

### Para producción considera:
- [ ] Usar variables de entorno para todas las URLs
- [ ] Encriptar contraseñas con bcrypt
- [ ] Implementar autenticación JWT
- [ ] Agregar rate limiting
- [ ] Usar HTTPS
- [ ] Separar validaciones en middleware
- [ ] Agregar tests unitarios
- [ ] Dockerizar la aplicación
- [ ] Implementar CI/CD

## Stack Tecnológico

### Frontend
- React 18
- Bootstrap 5
- Font Awesome Icons
- CSS Animations

### Backend
- Node.js
- Express.js
- PostgreSQL
- dotenv

### Herramientas de desarrollo
- npm
- Postman (testing)
- Git (versionamiento)

## Contribuir

1. Hacer un fork del proyecto
2. Crear una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir un Pull Request

## Notas importantes

### Desarrollo
- El CORS está configurado para aceptar `http://localhost:3000`
- Las contraseñas se guardan en texto plano (mejorar en producción)
- No hay autenticación ni autorización (agregar en futuras versiones)

### Producción
- Cambiar `NODE_ENV` a `production`
- Implementar HTTPS
- Usar variables de entorno seguras
- Implementar autenticación
- Agregar validaciones adicionales

## Soporte

Para reportar problemas o sugerencias:
1. Verifica el archivo `.env` esté correctamente configurado
2. Revisa los logs del servidor backend
3. Abre el DevTools del navegador (F12) para ver errores del frontend
4. Consulta la documentación de [Express](https://expressjs.com/) o [React](https://react.dev/)

## Licencia

Este proyecto está bajo la Licencia MIT. Ver [LICENSE.md](LICENSE.md) para más detalles.

---

**Versión:** 1.0.0  
**Última actualización:** Octubre 2025
**Autor:** Kadir Barquet

---

¡Gracias por usar esta aplicación! 