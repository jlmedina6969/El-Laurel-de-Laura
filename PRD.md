# PRD — Web Casa Rural El Laurel de Laura

## 1. Resumen

Sitio web para una casa de turismo rural en el norte de Tenerife, gestionada personalmente por su propietaria, Laura. Objetivo: transmitir la identidad de marca definida en [Brand_Book.md](Brand_Book.md) (calidez, tranquilidad, autenticidad, tradición canaria) y convertir visitas en consultas de reserva. Sitio ligero, emocional, visual y responsive.

## 2. Objetivos

- Comunicar en los primeros segundos la propuesta de valor: casa canaria auténtica, tranquilidad, naturaleza, cercanía de Laura como anfitriona.
- Generar consultas de reserva cualificadas mediante formulario de contacto y botón de disponibilidad visible en todo momento.
- Posicionar en buscadores para términos como "casa rural Tenerife", "turismo rural Tenerife", "senderismo Tenerife", "escapada rural naturaleza".
- Funcionar igual de bien en móvil, tablet y escritorio.

## 3. Público objetivo

- Parejas que buscan una escapada romántica.
- Familias que quieren alojarse en un entorno tranquilo.
- Senderistas y amantes de la naturaleza.
- Viajeros interesados en cultura y gastronomía local.
- Personas que teletrabajan y buscan unos días en ambiente relajado.
- Visitantes que prefieren el Tenerife rural y auténtico.

Ver detalle de marca en [Brand_Book.md](Brand_Book.md#1-concepto-de-marca).

## 4. Idiomas

Español (por defecto) e inglés. Selector de idioma visible en el header (ES/EN). Todo el contenido se redacta en ambos idiomas desde el inicio.

## 5. Estructura del sitio

Página única (single-page) con navegación por anclas, con las siguientes secciones obligatorias:

1. **Inicio (Hero)**
2. **Historia de la casa**
3. **Laura, tu anfitriona**
4. **Galería de fotografías**
5. **Habitaciones y zonas comunes**
6. **Servicios y equipamiento**
7. **Senderos y actividades cercanas**
8. **Ubicación / Mapa**
9. **Opiniones de huéspedes** (demostrativas)
10. **Preguntas frecuentes**
11. **Formulario de contacto**
12. **Botón fijo/visible "Consultar disponibilidad"**

### 5.1 Inicio (Hero)
- Imagen principal a pantalla completa (pendiente de fotografía real de la casa — ver §9).
- Frase inspiradora, ej.: *"Un refugio rural para descubrir Tenerife sin prisas."*
- CTA principal: "Consulta disponibilidad" → ancla a formulario de contacto.
- Menú de navegación con las secciones principales + selector ES/EN.

### 5.2 Historia de la casa
- Texto basado en la historia real aportada por el cliente: vivienda canaria de principios del s. XX, familia agricultora (papas, viñas, frutales, hortalizas), restauración cuidadosa por Laura conservando muros de piedra, vigas de madera, patio y muebles antiguos.
- Tono narrativo y emocional, en línea con [Brand_Book.md §4](Brand_Book.md#4-tono-de-voz).

### 5.3 Laura, tu anfitriona
- Presentación personal de Laura: gestión cercana, preparación de la casa antes de cada llegada, recomendaciones locales (restaurantes, mercados, senderos, rincones tranquilos).
- CTA de marca: "Pregunta a Laura".
- Foto de Laura pendiente (ver §9).

### 5.4 Galería de fotografías
- Grid/carrusel con fotos amplias de paisaje, casa, terraza y detalles interiores.
- Todas las imágenes pendientes de sustitución (ver §9 — el material actual en `/Imagenes` no corresponde a este proyecto).

### 5.5 Habitaciones y zonas comunes
- Descripción de habitaciones disponibles (nº y detalle pendiente de confirmar con el cliente) y zonas comunes: patio canario, jardín con frutales y aromáticas, terraza exterior con vistas, cocina equipada.
- Formato tarjeta por espacio, con foto, nombre y breve descripción en tono de marca.

### 5.6 Servicios y equipamiento
Basado en la información aportada:
- Arquitectura tradicional (muros de piedra, techos de madera).
- Patio canario interior con plantas y zona de descanso.
- Jardín privado con árboles frutales y plantas aromáticas.
- Terraza exterior con vistas al paisaje rural y al monte.
- Cocina equipada para productos de mercado local.
- Zona exterior para desayunar, leer o contemplar el atardecer.
- Información personalizada sobre senderos, restaurantes y actividades.
- Cesta de bienvenida con productos de la isla.
- Ambiente silencioso, cielo estrellado por la noche (baja contaminación lumínica).

### 5.7 Senderos y actividades cercanas
Contenido demostrativo inicial (distancias/detalles a confirmar — marcar como provisional):

1. Sendero del Bosque de Laurisilva — 2h, 6 km, dificultad baja-media.
2. Camino de los Miradores — 1h30, 5 km, dificultad baja.
3. Ruta del Barranco y la Fuente Antigua — 3h, 8 km, dificultad media.
4. Ascenso al Mirador de la Corona — 4h, 10 km, dificultad media-alta.
5. Paseo rural entre viñedos — 1h, 3 km, dificultad baja.

Otras actividades a incluir: visita a bodegas y degustación de vinos, mercados y productos locales, observación de estrellas, rutas en bicicleta, gastronomía canaria (guachinches, papas arrugadas, mojo, escaldón de gofio), visitas culturales a pueblos históricos, playas y piscinas naturales cercanas.

CTA de sección: "Descubre nuestras rutas" / "Explora el entorno".

### 5.8 Ubicación / Mapa
- Mapa embebido (Google Maps o similar) con la zona aproximada (norte de Tenerife) — coordenadas exactas pendientes de confirmar, marcar como provisional.
- Texto de apoyo: cercanía a pueblos históricos, miradores, zonas de monte, playas.

### 5.9 Opiniones de huéspedes
- Sección con 3-6 testimonios **claramente identificados como contenido demostrativo** (ej. etiqueta visible "Opiniones de ejemplo — pendientes de sustitución por reseñas reales").
- Formato: nombre (ficticio), valoración, cita breve.
- **Importante:** no publicar como reseñas reales hasta sustituirlas por opiniones verídicas.

### 5.10 Preguntas frecuentes
- Formato acordeón. Contenido a definir con el cliente; se proponen preguntas tipo mientras tanto (check-in/check-out, mascotas, aparcamiento, cancelaciones, niños, desayuno) marcadas como provisionales.

### 5.11 Formulario de contacto
- Campos: nombre, email, teléfono, fechas de entrada/salida, número de personas, mensaje.
- Al enviarse, llega por email a Laura; no gestiona pagos ni bloquea calendario automáticamente (motor de reservas con pagos queda fuera de alcance v1).
- Enlace opcional a plataforma externa (Booking/Airbnb) si el cliente confirma que dispone de perfil ahí — pendiente de confirmar.

### 5.12 Botón de disponibilidad/reserva
- Botón visible de forma persistente (sticky en header o flotante) con texto "Consulta disponibilidad" / "Reserva tu estancia", que lleva al formulario de contacto.

## 6. Requisitos técnicos

- **Responsive**: mobile-first, breakpoints móvil / tablet / escritorio.
- **Rendimiento**: imágenes optimizadas/comprimidas, formato WebP, lazy loading fuera del viewport inicial.
- **SEO**: metadatos (title/description) por idioma orientados a "casa rural Tenerife", "turismo rural Tenerife", "senderismo Tenerife", "escapada de naturaleza"; texto alternativo en imágenes; sitemap.
- **Hosting**: Vercel (según referencia en `LINKS_Y_COMPLEMENTOS_WEB.txt`).
- **Accesibilidad**: contraste conforme a la paleta del Brand Book, tamaños de fuente legibles, navegación por teclado en formulario.
- **Formulario de contacto**: envío por email (requiere servicio de envío, ej. Resend o similar, a definir en implementación).
- **Contenido provisional**: cualquier dato no confirmado (precios, coordenadas, teléfono, distancias exactas, políticas, enlaces de reserva) debe quedar visualmente marcado como provisional y fácil de editar/sustituir.

## 7. Fuera de alcance (v1)

- Blog.
- Motor de reservas con pagos online.
- Panel de administración de contenidos (CMS).

## 8. Métricas de éxito

- Nº de consultas de reserva recibidas vía formulario.
- Tiempo medio en página / tasa de rebote.
- Velocidad de carga (Core Web Vitals).

## 9. Contenido pendiente por confirmar con el cliente

- **Material gráfico completo**: el logo y las fotos actuales en `/Imagenes` pertenecen al proyecto anterior (Ávila) y no son válidos aquí. Se necesita: logo nuevo, fotos reales de la casa (exterior, patio, terraza, habitaciones, detalles) y foto de Laura. Mientras no lleguen, se maquetará con placeholders claramente marcados.
- **Habitaciones**: número exacto, nombres, capacidad y fotos de cada una.
- **Datos de contacto y reserva**: teléfono, email, enlace a Booking/Airbnb si existe, coordenadas exactas, precios, políticas de cancelación.
- **FAQ**: preguntas y respuestas reales a confirmar con Laura.
- **Rutas de senderismo**: distancias y duraciones a confirmar (se usan como contenido demostrativo inicial, tal como indicó el cliente).
- **Opiniones**: se usarán testimonios de ejemplo, claramente etiquetados como demostrativos, hasta disponer de reseñas reales.
