# Tren del Caribe al Día

App ciudadana (PWA) de **Vibras Positivas HM** que le hace seguimiento al **Tren del Caribe** (Tren Regional del Caribe). El 27 de noviembre de 2026 el presidente ordenó al Ministerio de Transporte y a la FDN hacer los estudios de factibilidad en un año.

- **Hoy**: se actualiza cada vez que se entra, con búsqueda en vivo al abrir y botón Actualizar.
- **Cuenta regresiva** al plazo de la factibilidad (27 nov 2027, hora Colombia).
- **En qué va**: los 10 pasos, desde la prefactibilidad hasta que el tren rueda.
- **Promesómetro**: quién prometió qué, cuándo y si se cumplió.
- **Trazado**: mapa de referencia animado con Cartagena, Barranquilla, Santa Marta, Valledupar, Riohacha, Montería y Chiriguaná.
- **¿Y Córdoba y el Bajo Cauca?**, con opinión para compartir por WhatsApp.
- **No lo confunda**: Tren del Caribe vs. Corredor Férreo Central.
- **Derecho de petición** a 11 entidades de una sola vez (correo, Gmail o copiar).
- Español e inglés.

Archivos
- `data/tren.json`: etapas, promesas, ciudades, cifras, línea de tiempo y autoridades. Se edita a mano y siempre lleva la fuente.
- `data/noticias.json` y `data/videos.json`: los llena el robot.
- `img/`: fotos reales de Wikimedia Commons que baja el robot, con créditos en `img/creditos.json`.
- `.github/workflows/robot.yml`: corre cada 30 minutos. Trae noticias, fotos de noticias (og:image), videos de YouTube y rehace `portada.jpg` (vista previa al compartir).

Ahorro de créditos de Netlify: los commits del robot llevan `[skip netlify]` y la app lee los datos (JSON e imágenes) directo de `raw.githubusercontent.com`, con respaldo a la copia local.

Fuentes: Valora Analitik, El Heraldo, El Noticion, Diario La Libertad, La FM, El Universal, ANI.

URL: https://tren-del-caribe-al-dia.netlify.app
