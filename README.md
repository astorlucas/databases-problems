# Proyecto de Base de Datos MongoDB con MongoDB Express

Este es un proyecto educativo simple para enseñar bases de datos NoSQL usando MongoDB y MongoDB Express con Docker.

## Requisitos

### Software Necesario

- **Docker Desktop** (debe estar ejecutándose)
- **Docker Compose** (incluido con Docker Desktop)
- **Navegador web** (Chrome, Firefox, Edge, Safari)

### Requisitos del Sistema

- **Windows 10/11** (versión 1903 o superior) con WSL 2 habilitado
- **macOS** (versión 10.15 o superior)
- **Linux** (Ubuntu 18.04+, CentOS 7+, RHEL 7+)
- **RAM:** Mínimo 4GB, recomendado 8GB
- **Espacio en disco:** Mínimo 2GB libres

## Instalación de Docker

### Windows

1. **Descargar Docker Desktop:**

   - Ir a: https://www.docker.com/products/docker-desktop/
   - Descargar "Docker Desktop for Windows"

2. **Instalar Docker Desktop:**

   - Ejecutar el instalador descargado
   - Seguir las instrucciones del asistente
   - **Importante:** Aceptar instalar WSL 2 cuando se solicite

3. **Configurar WSL 2 (si es necesario):**

   ```powershell
   # Ejecutar en PowerShell como Administrador
   wsl --install
   wsl --set-default-version 2
   ```

4. **Iniciar Docker Desktop:**
   - Buscar "Docker Desktop" en el menú inicio
   - Hacer clic para iniciar
   - Esperar a que aparezca el ícono de Docker en la bandeja del sistema
   - Verificar que el estado sea "Running"

### macOS

1. **Descargar Docker Desktop:**

   - Ir a: https://www.docker.com/products/docker-desktop/
   - Descargar "Docker Desktop for Mac"

2. **Instalar Docker Desktop:**

   - Abrir el archivo .dmg descargado
   - Arrastrar Docker a la carpeta Applications
   - Ejecutar Docker Desktop desde Applications

3. **Iniciar Docker Desktop:**
   - Buscar Docker en Spotlight (Cmd + Espacio)
   - Hacer clic para iniciar
   - Aceptar los permisos de seguridad si se solicitan

### Linux (Ubuntu/Debian)

1. **Actualizar el sistema:**

   ```bash
   sudo apt update
   sudo apt upgrade
   ```

2. **Instalar dependencias:**

   ```bash
   sudo apt install apt-transport-https ca-certificates curl gnupg lsb-release
   ```

3. **Agregar la clave GPG de Docker:**

   ```bash
   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
   ```

4. **Agregar el repositorio de Docker:**

   ```bash
   echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
   ```

5. **Instalar Docker:**

   ```bash
   sudo apt update
   sudo apt install docker-ce docker-ce-cli containerd.io docker-compose-plugin
   ```

6. **Agregar usuario al grupo docker:**

   ```bash
   sudo usermod -aG docker $USER
   ```

7. **Reiniciar la sesión** para aplicar los cambios

### Verificar la Instalación

```bash
# Verificar que Docker esté instalado y funcionando
docker --version
docker-compose --version

# Probar Docker con un contenedor simple
docker run hello-world
```

**Nota:** Asegúrate de que Docker Desktop esté ejecutándose antes de continuar con el proyecto.

## Estructura del Proyecto

```
databases-problems/
├── docker-compose.yml    # Configuración de servicios Docker
├── init.js              # Script de inicialización de la base de datos MongoDB
└── README.md            # Este archivo
```

## Cómo Ejecutar el Proyecto

1. **Clonar o descargar el proyecto**

   ```bash
   git clone <url-del-repositorio>
   cd databases-problems
   ```

2. **Ejecutar con Docker Compose**

   ```bash
   docker-compose up -d
   ```

3. **Acceder a MongoDB Express**

   - Abrir navegador en: **http://localhost:8080**
   - Username: `admin`
   - Password: `admin123`

4. **Explorar la base de datos**
   - En MongoDB Express, verás la base de datos `empresa_db`
   - Puedes explorar las colecciones: `sucursales`, `productos`, `empleados`, `ventas`
   - Haz clic en cada colección para ver los documentos

## Estructura de la Base de Datos

### Colecciones Creadas

1. **sucursales**

   - `_id` (ObjectId - identificador único)
   - `nombre` (String)
   - `direccion` (String)
   - `telefono` (String)
   - `ciudad` (String)
   - `fecha_apertura` (Date)

2. **productos**

   - `_id` (ObjectId - identificador único)
   - `nombre` (String)
   - `descripcion` (String)
   - `precio` (Number)
   - `stock` (Number)
   - `categoria` (String)
   - `costo` (Number)
   - `margen_ganancia` (Number)
   - `unidades_vendidas` (Number)
   - `fecha_creacion` (Date)

3. **empleados**

   - `_id` (ObjectId - identificador único)
   - `nombre` (String)
   - `apellido` (String)
   - `email` (String - único)
   - `telefono` (String)
   - `cargo` (String)
   - `salario` (Number)
   - `comision` (Number)
   - `horas_trabajadas` (Number)
   - `ventas_realizadas` (Number)
   - `fecha_contratacion` (Date)
   - `sucursal_id` (Number - referencia a sucursal)

4. **ventas**
   - `_id` (ObjectId - identificador único)
   - `fecha_venta` (Date)
   - `producto_id` (Number - referencia a producto)
   - `empleado_id` (Number - referencia a empleado)
   - `sucursal_id` (Number - referencia a sucursal)
   - `cantidad` (Number)
   - `precio_unitario` (Number)
   - `total` (Number)
   - `descuento` (Number)
   - `metodo_pago` (String)

### Datos de Ejemplo

- **5 sucursales** en diferentes ciudades
- **12 productos** de diversas categorías con costos y márgenes
- **20 empleados** distribuidos en las sucursales con métricas de rendimiento
- **60 ventas** de ejemplo con diferentes productos, empleados y métodos de pago

## Comandos Útiles

### Gestión de Contenedores

```bash
# Iniciar los servicios
docker-compose up -d

# Detener los servicios
docker-compose down

# Reiniciar los servicios
docker-compose restart

# Ver estado de los contenedores
docker-compose ps

# Ver logs de todos los servicios
docker-compose logs

# Ver logs de un servicio específico
docker-compose logs mongodb
docker-compose logs mongo-express
```

### Gestión de Datos

```bash
# Reiniciar con datos frescos (elimina todos los datos)
docker-compose down -v
docker-compose up -d

# Hacer backup de la base de datos
docker-compose exec mongodb mongodump --username admin --password admin123 --authenticationDatabase admin --db empresa_db --out /data/backup

# Restaurar backup
docker-compose exec mongodb mongorestore --username admin --password admin123 --authenticationDatabase admin --db empresa_db /data/backup/empresa_db
```

### Comandos de Diagnóstico

```bash
# Ver uso de recursos
docker stats

# Limpiar contenedores e imágenes no utilizadas
docker system prune -a

# Ver información detallada de los contenedores
docker-compose config

# Ejecutar MongoDB shell dentro del contenedor (interactivo)
docker-compose exec mongodb mongosh -u admin -p admin123 --authenticationDatabase admin empresa_db
```

### Acceder a MongoDB Shell (mongosh)

**Método 1: Shell Interactivo (Recomendado)**

```bash
# Conectarse directamente a la base de datos empresa_db
docker-compose exec mongodb mongosh -u admin -p admin123 --authenticationDatabase admin empresa_db

# O conectarse primero al admin y luego cambiar de base de datos
docker-compose exec mongodb mongosh -u admin -p admin123 --authenticationDatabase admin
# Luego en mongosh: use empresa_db
```

**Método 2: Desde tu máquina local (si tienes mongosh instalado)**

```bash
# Conectar directamente
mongosh "mongodb://admin:admin123@localhost:27017/empresa_db?authSource=admin"

# O paso a paso
mongosh mongodb://localhost:27017
# Luego en mongosh:
# use admin
# db.auth("admin", "admin123")
# use empresa_db
```

**Comandos útiles en mongosh:**

```javascript
// Mostrar la base de datos actual
db.getName()

// Listar todas las colecciones
show collections

// Contar documentos
db.productos.countDocuments()

// Ver documentos (limitados)
db.productos.find().limit(5)

// Ver documentos con formato legible
db.productos.find().pretty()

// Salir de mongosh
exit
```

### Comandos de Desarrollo

```bash
# Reconstruir las imágenes
docker-compose build

# Ver logs en tiempo real
docker-compose logs -f

# Ejecutar comandos MongoDB directamente
docker-compose exec mongodb mongosh -u admin -p admin123 --authenticationDatabase admin empresa_db --eval "db.productos.find().pretty()"
```

## Consultas de Ejemplo (MongoDB Query Language)

### Consultas Básicas

```javascript
// Ver todos los empleados con su sucursal (usando lookup para join)
db.empleados.aggregate([
  {
    $lookup: {
      from: "sucursales",
      localField: "sucursal_id",
      foreignField: "_id",
      as: "sucursal",
    },
  },
  {
    $unwind: "$sucursal",
  },
  {
    $project: {
      nombre: 1,
      apellido: 1,
      cargo: 1,
      "sucursal.nombre": 1,
    },
  },
]);

// Productos por categoría
db.productos.aggregate([
  {
    $group: {
      _id: "$categoria",
      cantidad: { $sum: 1 },
    },
  },
]);

// Empleados por sucursal
db.empleados.aggregate([
  {
    $group: {
      _id: "$sucursal_id",
      empleados: { $sum: 1 },
    },
  },
  {
    $lookup: {
      from: "sucursales",
      localField: "_id",
      foreignField: "_id",
      as: "sucursal",
    },
  },
  {
    $unwind: "$sucursal",
  },
  {
    $project: {
      sucursal: "$sucursal.nombre",
      empleados: 1,
    },
  },
]);
```

### Funciones Agregadas (Aggregation Pipeline)

```javascript
// Promedio de salarios por cargo
db.empleados.aggregate([
  {
    $group: {
      _id: "$cargo",
      salario_promedio: { $avg: "$salario" },
      cantidad: { $sum: 1 },
    },
  },
]);

// Suma total de ventas por empleado
db.ventas.aggregate([
  {
    $lookup: {
      from: "empleados",
      localField: "empleado_id",
      foreignField: "_id",
      as: "empleado",
    },
  },
  {
    $unwind: "$empleado",
  },
  {
    $group: {
      _id: "$empleado_id",
      nombre: { $first: "$empleado.nombre" },
      apellido: { $first: "$empleado.apellido" },
      total_ventas: { $sum: "$total" },
      ventas_realizadas: { $sum: 1 },
    },
  },
  {
    $sort: { total_ventas: -1 },
  },
]);

// Estadísticas de productos por categoría
db.productos.aggregate([
  {
    $group: {
      _id: "$categoria",
      cantidad_productos: { $sum: 1 },
      precio_promedio: { $avg: "$precio" },
      precio_minimo: { $min: "$precio" },
      precio_maximo: { $max: "$precio" },
      total_vendido: { $sum: "$unidades_vendidas" },
    },
  },
]);

// Ventas por mes
db.ventas.aggregate([
  {
    $group: {
      _id: {
        year: { $year: "$fecha_venta" },
        month: { $month: "$fecha_venta" },
      },
      cantidad_ventas: { $sum: 1 },
      total_ingresos: { $sum: "$total" },
      promedio_venta: { $avg: "$total" },
    },
  },
  {
    $sort: { "_id.year": 1, "_id.month": 1 },
  },
]);

// Top 5 productos más vendidos
db.ventas.aggregate([
  {
    $lookup: {
      from: "productos",
      localField: "producto_id",
      foreignField: "_id",
      as: "producto",
    },
  },
  {
    $unwind: "$producto",
  },
  {
    $group: {
      _id: "$producto_id",
      nombre: { $first: "$producto.nombre" },
      categoria: { $first: "$producto.categoria" },
      total_vendido: { $sum: "$cantidad" },
      ingresos: { $sum: "$total" },
    },
  },
  {
    $sort: { total_vendido: -1 },
  },
  {
    $limit: 5,
  },
]);

// Análisis de descuentos
db.ventas.aggregate([
  {
    $match: { descuento: { $gt: 0 } },
  },
  {
    $group: {
      _id: "$metodo_pago",
      cantidad_ventas: { $sum: 1 },
      descuento_promedio: { $avg: "$descuento" },
      total_con_descuento: { $sum: "$total" },
    },
  },
]);

// Rendimiento de empleados (ventas vs horas trabajadas)
db.empleados.aggregate([
  {
    $match: {
      $or: [{ cargo: "Vendedor" }, { cargo: "Vendedora" }],
    },
  },
  {
    $project: {
      nombre: 1,
      apellido: 1,
      cargo: 1,
      horas_trabajadas: 1,
      ventas_realizadas: 1,
      ventas_por_hora: {
        $divide: ["$ventas_realizadas", "$horas_trabajadas"],
      },
    },
  },
  {
    $sort: { ventas_por_hora: -1 },
  },
]);
```

### Consultas Simples (find)

```javascript
// Buscar todos los productos de una categoría
db.productos.find({ categoria: "Electrónicos" });

// Buscar empleados con salario mayor a 3000
db.empleados.find({ salario: { $gt: 3000 } });

// Buscar ventas de un rango de fechas
db.ventas.find({
  fecha_venta: {
    $gte: new Date("2024-02-01"),
    $lte: new Date("2024-02-28"),
  },
});

// Buscar productos con stock bajo
db.productos.find({ stock: { $lt: 20 } });

// Contar documentos
db.empleados.countDocuments({ cargo: "Vendedor" });
```

## Propósito Educativo

Este proyecto está diseñado para:

- Aprender conceptos básicos de bases de datos NoSQL
- Practicar consultas MongoDB (find, aggregate)
- Entender el modelo de documentos (BSON)
- Familiarizarse con MongoDB y MongoDB Express
- Aprender agregaciones y pipelines
- Experimentar con Docker para desarrollo
- Comparar diferencias entre bases de datos relacionales y NoSQL

## Conceptos Clave de MongoDB

### Diferencias con Bases de Datos Relacionales

1. **Sin esquema fijo**: Los documentos pueden tener diferentes campos
2. **Sin JOINs nativos**: Se usan referencias o documentos embebidos
3. **Agregaciones**: Se usan pipelines de agregación en lugar de SQL
4. **Flexibilidad**: Fácil agregar nuevos campos sin migraciones

### Estructura de Datos

- **Base de datos** → Colección de colecciones
- **Colección** → Similar a una tabla en SQL
- **Documento** → Similar a una fila en SQL, pero en formato JSON/BSON
- **Campo** → Similar a una columna en SQL

### Índices

Los índices mejoran el rendimiento de las consultas. En este proyecto se crean índices en:

- `sucursales.ciudad`
- `productos.categoria` y `productos.nombre`
- `empleados.sucursal_id` y `empleados.email` (único)
- `ventas.fecha_venta`, `ventas.producto_id`, `ventas.empleado_id`, `ventas.sucursal_id`

## Notas Importantes

- Los datos se crean automáticamente al iniciar el contenedor
- La base de datos persiste entre reinicios del contenedor
- Para empezar desde cero, usar `docker-compose down -v`
- MongoDB está disponible en el puerto 27017, MongoDB Express en el puerto 8080
- MongoDB usa autenticación: usuario `admin`, contraseña `admin123`

## Solución de Problemas

### Problemas de Instalación de Docker

#### Windows - Error "WSL 2 installation is incomplete"

```powershell
# Ejecutar en PowerShell como Administrador
wsl --install
wsl --set-default-version 2
# Reiniciar el sistema
```

#### Windows - Docker Desktop no inicia

- Verificar que la virtualización esté habilitada en BIOS
- Verificar que Hyper-V esté habilitado
- Ejecutar Docker Desktop como Administrador

#### macOS - Error de permisos

```bash
# Dar permisos de ejecución
sudo chmod +x /Applications/Docker.app/Contents/Resources/bin/docker
```

#### Linux - Error "Permission denied"

```bash
# Agregar usuario al grupo docker
sudo usermod -aG docker $USER
# Cerrar sesión y volver a iniciar
```

### Problemas del Proyecto

#### Si hay errores de puerto ocupado

```bash
# Detener todos los servicios
docker-compose down

# Cambiar puertos en docker-compose.yml si es necesario
# Luego reiniciar
docker-compose up -d
```

#### Si no puedes conectar a la base de datos

- Verificar que ambos contenedores estén ejecutándose: `docker-compose ps`
- Verificar los logs: `docker-compose logs mongodb`
- Usar las credenciales correctas:
  - Username: `admin`
  - Password: `admin123`
  - Database: `empresa_db`

#### Si los contenedores no inician

```bash
# Verificar logs de errores
docker-compose logs

# Limpiar todo y empezar de nuevo
docker-compose down -v
docker system prune -a
docker-compose up -d
```

#### Si la base de datos no tiene datos

```bash
# Verificar que el script init.js se ejecutó
docker-compose logs mongodb

# Si no hay datos, reiniciar con volumen limpio
docker-compose down -v
docker-compose up -d
```

#### Si MongoDB Express muestra error de conexión

- Esperar unos segundos después de iniciar los contenedores
- Verificar que MongoDB esté completamente iniciado: `docker-compose logs mongodb`
- Verificar que las credenciales en `docker-compose.yml` coincidan

## Recursos Adicionales

- [Documentación oficial de MongoDB](https://docs.mongodb.com/)
- [MongoDB University (cursos gratuitos)](https://university.mongodb.com/)
- [MongoDB Query Language](https://docs.mongodb.com/manual/tutorial/query-documents/)
- [MongoDB Aggregation Pipeline](https://docs.mongodb.com/manual/core/aggregation-pipeline/)
