# Portfolio personal — Vicente Ayuso Pino

Portfolio multipágina de un estudiante de 2.º de Desarrollo de Aplicaciones Web. Realizado con HTML, CSS y JavaScript, sin frameworks ni dependencias externas.

## Estructura

```text
portfolio-vicente/
├── index.html
├── paginas/
│   ├── proyectos.html
│   ├── sobre-mi.html
│   └── contacto.html
├── css/
│   └── estilos.css
├── js/
│   ├── main.js
│   └── contacto.js
├── img/
│   ├── logo.svg
│   ├── desarrollo.svg
│   ├── entremanos.svg
│   └── kartera.svg
└── README.md
```

## Abrir en local

Descomprime el ZIP y abre `index.html` en el navegador. También puedes abrir la carpeta en VS Code o VSCodium y utilizar Live Server. Todas las rutas son relativas.

## Publicación en GitHub Pages

1. Crea un repositorio público, por ejemplo `portfolio`.
2. Sube el contenido de esta carpeta a la raíz del repositorio.
3. En Settings > Pages, selecciona Deploy from a branch, rama `main` y carpeta `/ (root)`.
4. Guarda la configuración. La URL se mostrará en la sección Pages cuando termine el despliegue.

## Formulario de contacto

El formulario incluye validación y un modo local que prepara el mensaje para copiarlo, sin simular que ha sido enviado.

Para recibir correos reales, crea un formulario en Formspree, verifica el correo de destino y copia el endpoint que te facilite el servicio. Abre `js/contacto.js` y rellena la constante `ENDPOINT` con esa URL. No introduzcas contraseñas ni claves privadas en el código. Comprueba el envío desde tu web publicada.

## Personalización

- Las ilustraciones SVG de EntreManos y Kartera son bocetos; puedes sustituirlas por capturas reales.
- Puedes modificar los colores en las variables de `css/estilos.css`.
- Los textos y proyectos se editan en cada HTML. No se han inventado enlaces a perfiles o repositorios ni publicado un correo personal.
