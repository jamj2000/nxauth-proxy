# Aplicación de ejemplo con Next-Auth 5

## Pasos en el desarrollo de la aplicación

### Iniciar proyecto

```sh
npx  create-next-app  nxauth5
npm  install  next-auth@beta
```

### Preparar Base Datos 

1. Damos de alta una base de datos Postgres en [neon.tech](https://neon.tech).
2. Anotamos datos de conexión, disponibles en `Dashboard` -> `Connection Details` -> `Prisma`
  - schema.prisma
  - .env


### Instalar soporte para persistencia de datos

```sh
npm install prisma@7 -D
npm install @prisma/client@7

npx prisma init  # para crear archivo prisma/schema.prisma
```

Editamos archivo `prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model User {
  id String  @id @default(cuid())
  name String
// ...
}

// ...
```

Ejecutamos

```sh
npx  prisma  generate   # para generar cliente de prisma
npx  prisma  db  push   # para realizar migración (crear tabla)
```

Creamos archivo `lib/prisma.js`

```js
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

const globalForPrisma = globalThis

const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}

export default prisma
```



### Instalar adaptador para Prisma y adaptadores de bases de datos

```sh
npm install @auth/prisma-adapter @prisma/adapter-better-sqlite3@7 @prisma/adapter-pg@7
```

### Definir modelos para sistema de autenticación

Seguir la siguiente documentación: 
- https://authjs.dev/reference/adapter/prisma

Solo definimos los modelos `User` y `Account`

En el modelo `User` insertamos campo de password:

```prisma
model User {
    ...
    password  String?
    ...
}
```
Lo declaramos como opcional puesto que los proveedores OAuth no lo usan.

Y ejecutamos:

```sh
npx  prisma  generate
npx  prisma  db  push
```

### Cifrado de contraseñas

```sh
npm  install  bcryptjs   # para cifrar contraseñas
```


### Sembrado de datos

```sh
npm  install  @paralleldrive/cuid2   # instalar paquete para cuid
npx  prisma  db  seed                # realizar sembrado de datos
```

## Referencias 

- https://medium.com/@uriser/authentication-in-next-js-with-auth-js-nextauth-5-b74e3ae18ab8
- https://github.com/uriseroussi/next-nextauthjs-example
- https://www.youtube.com/watch?v=1MTyCvS05V4
- https://github.com/AntonioErdeljac/next-auth-v5-advanced-guide
- https://www.youtube.com/watch?v=VrBLfXfXfoY
- https://authjs.dev/
