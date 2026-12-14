---
title: "Builds Docker multi-etapa para Laravel + Vue: menos peso, despliegues más rápidos"
description: "Cómo separar las dependencias de compilación (Composer y Vite) de la imagen final de producción para reducir drásticamente el tamaño y la superficie de ataque."
date: "2026-11-28"
lang: "es"
tags: ["devops", "docker", "laravel"]
readingTime: 3
draft: false
---

Uno de los errores más frecuentes al contenedorizar una aplicación **Laravel + Inertia + Vue** es construir una única imagen que incluye PHP, Composer, Node.js, npm/pnpm, compiladores de sistema y `node_modules`. El resultado suele superar fácilmente el gigabyte y ralentiza cada despliegue en CI/CD.

### La regla de oro: compila aparte, ejecuta liviano

Con un `Dockerfile` **multi-etapa** (*multi-stage*), Node y Composer existen solo durante el *build*. La imagen final únicamente recibe los artefactos compilados (`public/build` y `vendor/` sin dependencias de desarrollo):

```dockerfile
# Etapa 1: dependencias PHP (sin dev)
FROM composer:2 AS vendor
WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --no-scripts --optimize-autoloader

# Etapa 2: compilación de assets Vue / Inertia con Vite
FROM node:22-alpine AS assets
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY resources ./resources
COPY vite.config.ts tsconfig.json ./
RUN pnpm build

# Etapa 3: runtime de producción limpio
FROM php:8.4-fpm-alpine AS app
WORKDIR /var/www/html
COPY . .
COPY --from=vendor /app/vendor ./vendor
COPY --from=assets /app/public/build ./public/build
```

### Qué ganas en producción y CI/CD

- **Imágenes mucho más pequeñas:** en proyectos como *Infraestructura Docker Roble* esta separación permitió reducir el peso en torno a un **68%**, acelerando los *push/pull* contra un **Container Registry** privado.
- **Menor superficie de ataque:** en producción no hay binarios de Node, Composer ni herramientas de compilación innecesarias.
- **Caché por capas más efectiva:** si solo cambias una vista Vue, Docker reutiliza la capa `vendor` sin reinstalar Composer.

Esta misma disciplina multi-etapa será clave cuando empiece a empaquetar binarios compilados en **Rust**, donde la imagen final puede bajar todavía más sobre `distroless` o `alpine`.
