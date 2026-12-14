---
title: "De Laravel + Vue hacia Rust: primeros choques mentales (y por qué valen la pena)"
description: "Qué cambia al pasar de PHP y TypeScript al modelo de ownership de Rust, y por qué la llegada de Laravel Rust hace este salto todavía más interesante."
date: "2026-12-14"
lang: "es"
tags: ["rust", "laravel-rust", "aprendizaje"]
readingTime: 3
draft: false
---

Después de más de seis años construyendo y desplegando sistemas en producción con **Laravel, Vue, Inertia y PostgreSQL**, decidí empezar un nuevo camino: aprender **Rust** en serio.

No se trata de abandonar el ecosistema PHP/JS que tantos resultados reales me ha dado, sino de incorporar una herramienta que te obliga a pensar distinto sobre memoria, concurrencia y contratos de datos.

### 1. Ownership vs. Recolector de basura

En PHP o TypeScript rara vez piensas en quién es dueño de un valor en memoria ni cuándo exactamente se libera. En Rust, cada valor tiene un único propietario (*owner*) y el compilador verifica en tiempo de compilación que no existan referencias colgantes ni mutaciones concurrentes inseguras.

Al principio el *borrow checker* parece estricto, pero pronto notas el cambio de mentalidad: los errores que antes aparecían un viernes por la tarde en producción ahora se detienen antes de generar el binario.

### 2. Adiós a `null` y excepciones silenciosas

En lugar de devolver `null` o lanzar excepciones que alguien podría olvidar capturar, Rust modela explícitamente la ausencia y el fallo con `Option<T>` y `Result<T, E>`:

```rust
fn parse_port(raw: &str) -> Result<u16, String> {
    raw.parse::<u16>()
        .map_err(|_| format!("Puerto inválido: '{raw}'"))
}

fn main() {
    match parse_port("8080") {
        Ok(port) => println!("Servidor listo en el puerto {port}"),
        Err(err) => eprintln!("Error de configuración: {err}"),
    }
}
```

Ese patrón te recuerda las buenas prácticas de tipado estricto que ya aplicamos con **PHPStan** y **TypeScript**, pero llevadas al núcleo del lenguaje.

### 3. El puente natural: Laravel Rust

Con el lanzamiento en beta de **Laravel Rust** (construido sobre **Tokio** y **Axum**), el puente desde mi stack diario se volvió inmediato:

```bash
laravel new mi-proyecto --rust
```

Poder practicar rutas, migraciones, autenticación e **Inertia + Vue** respaldados por un backend asíncrono en Rust es exactamente el laboratorio que buscaba para esta etapa. Iré documentando en estas notas lo que vaya descubriendo en el camino.
