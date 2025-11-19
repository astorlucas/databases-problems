// MongoDB Initialization Script
// This script creates collections and inserts sample data for the empresa_db database

// Switch to the empresa_db database
db = db.getSiblingDB('empresa_db');

// Create collections (MongoDB creates collections automatically on first insert, but we can create them explicitly)
db.createCollection('sucursales');
db.createCollection('productos');
db.createCollection('empleados');
db.createCollection('ventas');

// Insert sample data into sucursales collection
db.sucursales.insertMany([
  {
    _id: 1,
    nombre: 'Sucursal Centro',
    direccion: 'Av. Principal 123',
    telefono: '555-0101',
    ciudad: 'Ciudad Capital',
    fecha_apertura: new Date('2020-01-15')
  },
  {
    _id: 2,
    nombre: 'Sucursal Norte',
    direccion: 'Calle Norte 456',
    telefono: '555-0102',
    ciudad: 'Ciudad Norte',
    fecha_apertura: new Date('2020-03-20')
  },
  {
    _id: 3,
    nombre: 'Sucursal Sur',
    direccion: 'Av. Sur 789',
    telefono: '555-0103',
    ciudad: 'Ciudad Sur',
    fecha_apertura: new Date('2020-06-10')
  },
  {
    _id: 4,
    nombre: 'Sucursal Este',
    direccion: 'Calle Este 321',
    telefono: '555-0104',
    ciudad: 'Ciudad Este',
    fecha_apertura: new Date('2021-02-14')
  },
  {
    _id: 5,
    nombre: 'Sucursal Oeste',
    direccion: 'Av. Oeste 654',
    telefono: '555-0105',
    ciudad: 'Ciudad Oeste',
    fecha_apertura: new Date('2021-05-30')
  }
]);

// Insert sample data into productos collection
db.productos.insertMany([
  {
    _id: 1,
    nombre: 'Laptop Dell Inspiron',
    descripcion: 'Laptop de 15 pulgadas con procesador Intel i5',
    precio: 899.99,
    stock: 25,
    categoria: 'Electrónicos',
    costo: 650.00,
    margen_ganancia: 38.46,
    unidades_vendidas: 45,
    fecha_creacion: new Date()
  },
  {
    _id: 2,
    nombre: 'Mouse Inalámbrico',
    descripcion: 'Mouse óptico inalámbrico USB',
    precio: 29.99,
    stock: 150,
    categoria: 'Accesorios',
    costo: 15.00,
    margen_ganancia: 99.93,
    unidades_vendidas: 120,
    fecha_creacion: new Date()
  },
  {
    _id: 3,
    nombre: 'Teclado Mecánico',
    descripcion: 'Teclado mecánico RGB con switches azules',
    precio: 89.99,
    stock: 40,
    categoria: 'Accesorios',
    costo: 45.00,
    margen_ganancia: 99.98,
    unidades_vendidas: 35,
    fecha_creacion: new Date()
  },
  {
    _id: 4,
    nombre: 'Monitor Samsung 24"',
    descripcion: 'Monitor LED de 24 pulgadas Full HD',
    precio: 199.99,
    stock: 30,
    categoria: 'Electrónicos',
    costo: 120.00,
    margen_ganancia: 66.66,
    unidades_vendidas: 28,
    fecha_creacion: new Date()
  },
  {
    _id: 5,
    nombre: 'Impresora HP LaserJet',
    descripcion: 'Impresora láser monocromática',
    precio: 149.99,
    stock: 15,
    categoria: 'Oficina',
    costo: 80.00,
    margen_ganancia: 87.49,
    unidades_vendidas: 12,
    fecha_creacion: new Date()
  },
  {
    _id: 6,
    nombre: 'Cafetera Eléctrica',
    descripcion: 'Cafetera automática de 12 tazas',
    precio: 79.99,
    stock: 20,
    categoria: 'Hogar',
    costo: 35.00,
    margen_ganancia: 128.54,
    unidades_vendidas: 18,
    fecha_creacion: new Date()
  },
  {
    _id: 7,
    nombre: 'Silla Ergonómica',
    descripcion: 'Silla de oficina con soporte lumbar',
    precio: 199.99,
    stock: 12,
    categoria: 'Muebles',
    costo: 90.00,
    margen_ganancia: 122.21,
    unidades_vendidas: 8,
    fecha_creacion: new Date()
  },
  {
    _id: 8,
    nombre: 'Escritorio de Madera',
    descripcion: 'Escritorio de madera maciza 120cm',
    precio: 299.99,
    stock: 8,
    categoria: 'Muebles',
    costo: 150.00,
    margen_ganancia: 99.99,
    unidades_vendidas: 5,
    fecha_creacion: new Date()
  },
  {
    _id: 9,
    nombre: 'Tablet Samsung Galaxy',
    descripcion: 'Tablet de 10 pulgadas con Android',
    precio: 249.99,
    stock: 18,
    categoria: 'Electrónicos',
    costo: 180.00,
    margen_ganancia: 38.88,
    unidades_vendidas: 22,
    fecha_creacion: new Date()
  },
  {
    _id: 10,
    nombre: 'Auriculares Bluetooth',
    descripcion: 'Auriculares inalámbricos con cancelación de ruido',
    precio: 89.99,
    stock: 35,
    categoria: 'Accesorios',
    costo: 40.00,
    margen_ganancia: 124.98,
    unidades_vendidas: 30,
    fecha_creacion: new Date()
  },
  {
    _id: 11,
    nombre: 'Router WiFi 6',
    descripcion: 'Router inalámbrico de alta velocidad',
    precio: 129.99,
    stock: 22,
    categoria: 'Electrónicos',
    costo: 70.00,
    margen_ganancia: 85.70,
    unidades_vendidas: 15,
    fecha_creacion: new Date()
  },
  {
    _id: 12,
    nombre: 'Disco Duro Externo 1TB',
    descripcion: 'Disco duro portátil USB 3.0',
    precio: 69.99,
    stock: 28,
    categoria: 'Accesorios',
    costo: 35.00,
    margen_ganancia: 99.97,
    unidades_vendidas: 25,
    fecha_creacion: new Date()
  }
]);

// Insert sample data into empleados collection
db.empleados.insertMany([
  {
    _id: 1,
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan.perez@empresa.com',
    telefono: '555-1001',
    cargo: 'Gerente',
    salario: 4500.00,
    comision: 2.5,
    horas_trabajadas: 40,
    ventas_realizadas: 0,
    fecha_contratacion: new Date('2020-01-15'),
    sucursal_id: 1
  },
  {
    _id: 2,
    nombre: 'María',
    apellido: 'González',
    email: 'maria.gonzalez@empresa.com',
    telefono: '555-1002',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 45,
    fecha_contratacion: new Date('2020-02-01'),
    sucursal_id: 1
  },
  {
    _id: 3,
    nombre: 'Carlos',
    apellido: 'Rodríguez',
    email: 'carlos.rodriguez@empresa.com',
    telefono: '555-1003',
    cargo: 'Vendedor',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 38,
    fecha_contratacion: new Date('2020-02-15'),
    sucursal_id: 1
  },
  {
    _id: 4,
    nombre: 'Ana',
    apellido: 'Martínez',
    email: 'ana.martinez@empresa.com',
    telefono: '555-1004',
    cargo: 'Gerente',
    salario: 4500.00,
    comision: 2.5,
    horas_trabajadas: 40,
    ventas_realizadas: 0,
    fecha_contratacion: new Date('2020-03-20'),
    sucursal_id: 2
  },
  {
    _id: 5,
    nombre: 'Luis',
    apellido: 'Fernández',
    email: 'luis.fernandez@empresa.com',
    telefono: '555-1005',
    cargo: 'Vendedor',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 42,
    fecha_contratacion: new Date('2020-04-01'),
    sucursal_id: 2
  },
  {
    _id: 6,
    nombre: 'Carmen',
    apellido: 'López',
    email: 'carmen.lopez@empresa.com',
    telefono: '555-1006',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 35,
    fecha_contratacion: new Date('2020-04-15'),
    sucursal_id: 2
  },
  {
    _id: 7,
    nombre: 'Pedro',
    apellido: 'Sánchez',
    email: 'pedro.sanchez@empresa.com',
    telefono: '555-1007',
    cargo: 'Gerente',
    salario: 4500.00,
    comision: 2.5,
    horas_trabajadas: 40,
    ventas_realizadas: 0,
    fecha_contratacion: new Date('2020-06-10'),
    sucursal_id: 3
  },
  {
    _id: 8,
    nombre: 'Laura',
    apellido: 'García',
    email: 'laura.garcia@empresa.com',
    telefono: '555-1008',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 48,
    fecha_contratacion: new Date('2020-07-01'),
    sucursal_id: 3
  },
  {
    _id: 9,
    nombre: 'Miguel',
    apellido: 'Hernández',
    email: 'miguel.hernandez@empresa.com',
    telefono: '555-1009',
    cargo: 'Vendedor',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 41,
    fecha_contratacion: new Date('2020-07-15'),
    sucursal_id: 3
  },
  {
    _id: 10,
    nombre: 'Isabel',
    apellido: 'Jiménez',
    email: 'isabel.jimenez@empresa.com',
    telefono: '555-1010',
    cargo: 'Gerente',
    salario: 4500.00,
    comision: 2.5,
    horas_trabajadas: 40,
    ventas_realizadas: 0,
    fecha_contratacion: new Date('2021-02-14'),
    sucursal_id: 4
  },
  {
    _id: 11,
    nombre: 'Roberto',
    apellido: 'Moreno',
    email: 'roberto.moreno@empresa.com',
    telefono: '555-1011',
    cargo: 'Vendedor',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 39,
    fecha_contratacion: new Date('2021-03-01'),
    sucursal_id: 4
  },
  {
    _id: 12,
    nombre: 'Patricia',
    apellido: 'Ruiz',
    email: 'patricia.ruiz@empresa.com',
    telefono: '555-1012',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 44,
    fecha_contratacion: new Date('2021-03-15'),
    sucursal_id: 4
  },
  {
    _id: 13,
    nombre: 'Fernando',
    apellido: 'Díaz',
    email: 'fernando.diaz@empresa.com',
    telefono: '555-1013',
    cargo: 'Gerente',
    salario: 4500.00,
    comision: 2.5,
    horas_trabajadas: 40,
    ventas_realizadas: 0,
    fecha_contratacion: new Date('2021-05-30'),
    sucursal_id: 5
  },
  {
    _id: 14,
    nombre: 'Sandra',
    apellido: 'Álvarez',
    email: 'sandra.alvarez@empresa.com',
    telefono: '555-1014',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 37,
    fecha_contratacion: new Date('2021-06-15'),
    sucursal_id: 5
  },
  {
    _id: 15,
    nombre: 'Antonio',
    apellido: 'Romero',
    email: 'antonio.romero@empresa.com',
    telefono: '555-1015',
    cargo: 'Vendedor',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 43,
    fecha_contratacion: new Date('2021-07-01'),
    sucursal_id: 5
  },
  {
    _id: 16,
    nombre: 'Elena',
    apellido: 'Torres',
    email: 'elena.torres@empresa.com',
    telefono: '555-1016',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 36,
    fecha_contratacion: new Date('2021-08-15'),
    sucursal_id: 1
  },
  {
    _id: 17,
    nombre: 'Diego',
    apellido: 'Vargas',
    email: 'diego.vargas@empresa.com',
    telefono: '555-1017',
    cargo: 'Vendedor',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 40,
    fecha_contratacion: new Date('2021-09-01'),
    sucursal_id: 2
  },
  {
    _id: 18,
    nombre: 'Lucía',
    apellido: 'Mendoza',
    email: 'lucia.mendoza@empresa.com',
    telefono: '555-1018',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 46,
    fecha_contratacion: new Date('2021-10-15'),
    sucursal_id: 3
  },
  {
    _id: 19,
    nombre: 'Ricardo',
    apellido: 'Silva',
    email: 'ricardo.silva@empresa.com',
    telefono: '555-1019',
    cargo: 'Vendedor',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 33,
    fecha_contratacion: new Date('2021-11-01'),
    sucursal_id: 4
  },
  {
    _id: 20,
    nombre: 'Valentina',
    apellido: 'Castro',
    email: 'valentina.castro@empresa.com',
    telefono: '555-1020',
    cargo: 'Vendedora',
    salario: 2800.00,
    comision: 5.0,
    horas_trabajadas: 40,
    ventas_realizadas: 47,
    fecha_contratacion: new Date('2021-12-15'),
    sucursal_id: 5
  }
]);

// Insert sample data into ventas collection
db.ventas.insertMany([
  { fecha_venta: new Date('2024-01-15'), producto_id: 1, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 899.99, total: 899.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-16'), producto_id: 2, empleado_id: 2, sucursal_id: 1, cantidad: 3, precio_unitario: 29.99, total: 89.97, descuento: 5, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-01-17'), producto_id: 3, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-18'), producto_id: 4, empleado_id: 2, sucursal_id: 1, cantidad: 2, precio_unitario: 199.99, total: 399.98, descuento: 10, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-19'), producto_id: 5, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 149.99, total: 149.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-01-20'), producto_id: 6, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 79.99, total: 79.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-01-21'), producto_id: 7, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 15, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-22'), producto_id: 8, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 299.99, total: 299.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-23'), producto_id: 9, empleado_id: 3, sucursal_id: 1, cantidad: 2, precio_unitario: 249.99, total: 499.98, descuento: 8, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-24'), producto_id: 10, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-01-25'), producto_id: 11, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 129.99, total: 129.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-26'), producto_id: 12, empleado_id: 2, sucursal_id: 1, cantidad: 3, precio_unitario: 69.99, total: 209.97, descuento: 12, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-01-27'), producto_id: 1, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 899.99, total: 899.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-28'), producto_id: 2, empleado_id: 2, sucursal_id: 1, cantidad: 5, precio_unitario: 29.99, total: 149.95, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-01-29'), producto_id: 3, empleado_id: 3, sucursal_id: 1, cantidad: 2, precio_unitario: 89.99, total: 179.98, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-01-30'), producto_id: 4, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-01'), producto_id: 5, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 149.99, total: 149.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-02'), producto_id: 6, empleado_id: 2, sucursal_id: 1, cantidad: 2, precio_unitario: 79.99, total: 159.98, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-03'), producto_id: 7, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-04'), producto_id: 8, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 299.99, total: 299.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-05'), producto_id: 9, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 249.99, total: 249.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-06'), producto_id: 10, empleado_id: 2, sucursal_id: 1, cantidad: 2, precio_unitario: 89.99, total: 179.98, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-07'), producto_id: 11, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 129.99, total: 129.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-08'), producto_id: 12, empleado_id: 2, sucursal_id: 1, cantidad: 2, precio_unitario: 69.99, total: 139.98, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-09'), producto_id: 1, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 899.99, total: 899.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-10'), producto_id: 2, empleado_id: 2, sucursal_id: 1, cantidad: 4, precio_unitario: 29.99, total: 119.96, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-11'), producto_id: 3, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-12'), producto_id: 4, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-13'), producto_id: 5, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 149.99, total: 149.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-14'), producto_id: 6, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 79.99, total: 79.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-15'), producto_id: 7, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-16'), producto_id: 8, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 299.99, total: 299.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-17'), producto_id: 9, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 249.99, total: 249.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-18'), producto_id: 10, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-19'), producto_id: 11, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 129.99, total: 129.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-20'), producto_id: 12, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 69.99, total: 69.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-21'), producto_id: 1, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 899.99, total: 899.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-22'), producto_id: 2, empleado_id: 2, sucursal_id: 1, cantidad: 3, precio_unitario: 29.99, total: 89.97, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-23'), producto_id: 3, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-24'), producto_id: 4, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-25'), producto_id: 5, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 149.99, total: 149.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-26'), producto_id: 6, empleado_id: 2, sucursal_id: 1, cantidad: 2, precio_unitario: 79.99, total: 159.98, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-02-27'), producto_id: 7, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-28'), producto_id: 8, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 299.99, total: 299.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-02-29'), producto_id: 9, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 249.99, total: 249.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-03-01'), producto_id: 10, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-02'), producto_id: 11, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 129.99, total: 129.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-03-03'), producto_id: 12, empleado_id: 2, sucursal_id: 1, cantidad: 2, precio_unitario: 69.99, total: 139.98, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-04'), producto_id: 1, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 899.99, total: 899.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-05'), producto_id: 2, empleado_id: 2, sucursal_id: 1, cantidad: 5, precio_unitario: 29.99, total: 149.95, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-03-06'), producto_id: 3, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-07'), producto_id: 4, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-03-08'), producto_id: 5, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 149.99, total: 149.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-09'), producto_id: 6, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 79.99, total: 79.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-03-10'), producto_id: 7, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 199.99, total: 199.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-11'), producto_id: 8, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 299.99, total: 299.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-12'), producto_id: 9, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 249.99, total: 249.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-03-13'), producto_id: 10, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 89.99, total: 89.99, descuento: 0, metodo_pago: 'Tarjeta' },
  { fecha_venta: new Date('2024-03-14'), producto_id: 11, empleado_id: 3, sucursal_id: 1, cantidad: 1, precio_unitario: 129.99, total: 129.99, descuento: 0, metodo_pago: 'Efectivo' },
  { fecha_venta: new Date('2024-03-15'), producto_id: 12, empleado_id: 2, sucursal_id: 1, cantidad: 1, precio_unitario: 69.99, total: 69.99, descuento: 0, metodo_pago: 'Tarjeta' }
]);

// Create indexes for better performance
db.sucursales.createIndex({ ciudad: 1 });
db.productos.createIndex({ categoria: 1 });
db.productos.createIndex({ nombre: 1 });
db.empleados.createIndex({ sucursal_id: 1 });
db.empleados.createIndex({ email: 1 }, { unique: true });
db.ventas.createIndex({ fecha_venta: 1 });
db.ventas.createIndex({ producto_id: 1 });
db.ventas.createIndex({ empleado_id: 1 });
db.ventas.createIndex({ sucursal_id: 1 });

// Display collection statistics
print('Collections created successfully!');
print('Sucursales: ' + db.sucursales.countDocuments());
print('Productos: ' + db.productos.countDocuments());
print('Empleados: ' + db.empleados.countDocuments());
print('Ventas: ' + db.ventas.countDocuments());
