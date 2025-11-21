# Página temporal (4–5 días)

Archivos principales:

- `index.html`: estructura y el texto del aviso.
- `styles.css`: estilos y decoración.
- `script.js`: controla la expiración y el contador.

Cómo usar:

1. Abre `index.html` en tu navegador (doble clic o `Invoke-Item .\index.html` en PowerShell).
2. Para editar el mensaje, modifica el texto dentro del elemento `<p id="message">` en `index.html`.
3. Si quieres fijar cuándo comienza la cuenta, en `script.js` cambia `startDateString` por una fecha ISO.
4. Cambia `expiryDays` en `script.js` a `4` o `5` según necesites.

Ejecutar localmente (PowerShell):

```powershell
# abrir el html en el navegador (desde la carpeta donde están los archivos)
Invoke-Item .\index.html

# o servir por un servidor simple Python (útil para pruebas CORS)
# python -m http.server 8000; then open http://localhost:8000
```

Despliegue rápido:

- Puedes subir estos tres archivos a GitHub y habilitar GitHub Pages (branch `main` / carpeta raíz), o usar cualquier hosting estático.

Si quieres, puedo:
- Personalizar la decoración (colores, animaciones). 
- Añadir una forma de editar el texto desde la propia página (interfaz simple).
- Preparar un pequeño script para publicar en GitHub Pages automáticamente.

Agregar la imagen adjunta:

- Coloca la imagen que me enviaste en esta carpeta (`c:\Users\ssnti\Desktop\dni`) y nómbrala `attachment.png`.
- La página mostrará esa imagen automáticamente en la sección "Imagen adjunta".
