# MODIFICADO: 1. Traemos un sistema operativo Linux ultra ligero que ya tiene Node.js instalado
FROM node:24-alpine

# 2. Le decimos a Docker en qué carpeta interna va a trabajar
WORKDIR /app

# 3. Copiamos los archivos de dependencias de nuestro proyecto al contenedor
COPY package*.json ./

# MODIFICADO: 4. Le ordenamos a Docker que instale las librerías (ej. Express)
RUN npm ci

# MODIFICADO: 5. Copiamos el código del Catálogo dentro del contenedor
COPY index.js db.js ./

# 6. Exponemos el puerto por el que se comunica nuestro microservicio
EXPOSE 3000

# MODIFICADO: 7. El comando final que se ejecutará cuando el contenedor se encienda
CMD ["node", "index.js"]
